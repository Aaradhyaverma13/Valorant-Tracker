const express = require('express');
const router = express.Router();
const Player = require('../models/Player');
const Match = require('../models/Match');
const riotApi = require('../services/riotApi');

// Get player by Riot ID and tagline
router.get('/:riotId/:tagline', async (req, res) => {
  try {
    const { riotId, tagline } = req.params;
    
    // Check if player exists in database
    let player = await Player.findOne({ riotId, tagline });
    
    if (!player) {
      // Player not in database, fetch from Riot API
      try {
        const accountData = await riotApi.getPlayerAccount(riotId, tagline);
        const valorantData = await riotApi.getValorantPlayer(accountData.puuid);
        const mmrData = await riotApi.getPlayerMMR(accountData.puuid);
        
        // Create new player
        player = new Player({
          riotId,
          tagline,
          displayName: accountData.gameName,
          accountLevel: valorantData.accountLevel || 0,
          currentRank: {
            tier: mmrData.currenttierpatched || 'Unranked',
            rank: '1',
            rr: mmrData.ranking_in_tier || 0
          }
        });
        
        await player.save();
      } catch (error) {
        return res.status(404).json({ error: error.message });
      }
    }
    
    res.json(player);
  } catch (error) {
    console.error('Error fetching player:', error);
    res.status(500).json({ error: 'Failed to fetch player' });
  }
});

// Update player stats and fetch recent matches
router.post('/:riotId/:tagline/update', async (req, res) => {
  try {
    const { riotId, tagline } = req.params;
    
    // Get player from database
    let player = await Player.findOne({ riotId, tagline });
    if (!player) {
      return res.status(404).json({ error: 'Player not found' });
    }
    
    // Get account data from Riot API
    const accountData = await riotApi.getPlayerAccount(riotId, tagline);
    const valorantData = await riotApi.getValorantPlayer(accountData.puuid);
    const mmrData = await riotApi.getPlayerMMR(accountData.puuid);
    const matchHistory = await riotApi.getMatchHistory(accountData.puuid, 0, 20);
    
    // Update player info
    player.displayName = accountData.gameName;
    player.accountLevel = valorantData.accountLevel || 0;
    player.currentRank = {
      tier: mmrData.currenttierpatched || 'Unranked',
      rank: '1',
      rr: mmrData.ranking_in_tier || 0
    };
    player.lastUpdated = new Date();
    
    // Process recent matches
    let totalKills = 0, totalDeaths = 0, totalAssists = 0;
    let wins = 0, losses = 0;
    const agentStats = {};
    
    for (const matchId of matchHistory) {
      // Check if match already exists
      let match = await Match.findOne({ matchId, playerId: player._id });
      
      if (!match) {
        try {
          const matchData = await riotApi.getMatchDetails(matchId);
          const playerStats = riotApi.extractPlayerStats(matchData, accountData.puuid);
          const teamStats = riotApi.extractTeamStats(matchData, matchData.players.find(p => p.puuid === accountData.puuid)?.teamId);
          
          if (playerStats) {
            // Create new match
            match = new Match({
              matchId,
              playerId: player._id,
              matchData: {
                map: matchData.metadata.map,
                mode: matchData.metadata.mode,
                startTime: new Date(matchData.metadata.game_start),
                endTime: new Date(matchData.metadata.game_start + matchData.metadata.game_length * 1000),
                duration: matchData.metadata.game_length,
                result: matchData.teams.find(t => t.teamId === matchData.players.find(p => p.puuid === accountData.puuid)?.teamId)?.won ? 'Victory' : 'Defeat',
                score: {
                  teamScore: matchData.teams.find(t => t.teamId === matchData.players.find(p => p.puuid === accountData.puuid)?.teamId)?.rounds_won || 0,
                  enemyScore: matchData.teams.find(t => t.teamId !== matchData.players.find(p => p.puuid === accountData.puuid)?.teamId)?.rounds_won || 0
                },
                playerStats,
                teamStats
              },
              rankInfo: {
                tier: mmrData.currenttierpatched || 'Unranked',
                rank: '1',
                rr: mmrData.ranking_in_tier || 0
              }
            });
            
            await match.save();
            
            // Update running totals
            totalKills += playerStats.kills;
            totalDeaths += playerStats.deaths;
            totalAssists += playerStats.assists;
            
            if (match.matchData.result === 'Victory') wins++;
            else losses++;
            
            // Track agent stats
            if (!agentStats[playerStats.agent]) {
              agentStats[playerStats.agent] = { gamesPlayed: 0, wins: 0 };
            }
            agentStats[playerStats.agent].gamesPlayed++;
            if (match.matchData.result === 'Victory') {
              agentStats[playerStats.agent].wins++;
            }
          }
        } catch (error) {
          console.error(`Error processing match ${matchId}:`, error);
        }
      }
    }
    
    // Update player stats
    player.totalMatches = wins + losses;
    player.totalWins = wins;
    player.totalLosses = losses;
    player.winRate = player.totalMatches > 0 ? (wins / player.totalMatches) * 100 : 0;
    player.averageKills = player.totalMatches > 0 ? totalKills / player.totalMatches : 0;
    player.averageDeaths = player.totalMatches > 0 ? totalDeaths / player.totalMatches : 0;
    player.averageAssists = player.totalMatches > 0 ? totalAssists / player.totalMatches : 0;
    player.averageKDRatio = player.averageDeaths > 0 ? player.averageKills / player.averageDeaths : player.averageKills;
    
    // Update favorite agents
    player.favoriteAgents = Object.entries(agentStats).map(([agent, stats]) => ({
      agent,
      gamesPlayed: stats.gamesPlayed,
      winRate: stats.gamesPlayed > 0 ? (stats.wins / stats.gamesPlayed) * 100 : 0
    })).sort((a, b) => b.gamesPlayed - a.gamesPlayed).slice(0, 5);
    
    await player.save();
    
    res.json({ message: 'Player updated successfully', player });
  } catch (error) {
    console.error('Error updating player:', error);
    res.status(500).json({ error: 'Failed to update player' });
  }
});

// Get player's match history
router.get('/:riotId/:tagline/matches', async (req, res) => {
  try {
    const { riotId, tagline } = req.params;
    const { page = 1, limit = 10 } = req.query;
    
    const player = await Player.findOne({ riotId, tagline });
    if (!player) {
      return res.status(404).json({ error: 'Player not found' });
    }
    
    const matches = await Match.find({ playerId: player._id })
      .sort({ 'matchData.startTime': -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);
    
    const total = await Match.countDocuments({ playerId: player._id });
    
    res.json({
      matches,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    console.error('Error fetching matches:', error);
    res.status(500).json({ error: 'Failed to fetch matches' });
  }
});

module.exports = router;

