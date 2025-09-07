const express = require('express');
const router = express.Router();
const Player = require('../models/Player');
const Match = require('../models/Match');

// Get global statistics
router.get('/global', async (req, res) => {
  try {
    const totalPlayers = await Player.countDocuments();
    const totalMatches = await Match.countDocuments();
    
    // Get top players by different metrics
    const topKillers = await Player.find().sort({ averageKills: -1 }).limit(10).select('riotId tagline displayName averageKills');
    const topWinRate = await Player.find({ totalMatches: { $gte: 10 } }).sort({ winRate: -1 }).limit(10).select('riotId tagline displayName winRate totalMatches');
    const topKDRatio = await Player.find({ totalMatches: { $gte: 10 } }).sort({ averageKDRatio: -1 }).limit(10).select('riotId tagline displayName averageKDRatio totalMatches');
    
    res.json({
      totalPlayers,
      totalMatches,
      topKillers,
      topWinRate,
      topKDRatio
    });
  } catch (error) {
    console.error('Error fetching global stats:', error);
    res.status(500).json({ error: 'Failed to fetch global stats' });
  }
});

// Get player performance trends
router.get('/player/:playerId/trends', async (req, res) => {
  try {
    const { playerId } = req.params;
    const { days = 30 } = req.query;
    
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - parseInt(days));
    
    const matches = await Match.find({
      playerId,
      'matchData.startTime': { $gte: cutoffDate }
    }).sort({ 'matchData.startTime': 1 });
    
    // Calculate daily averages
    const dailyStats = {};
    matches.forEach(match => {
      const date = match.matchData.startTime.toISOString().split('T')[0];
      if (!dailyStats[date]) {
        dailyStats[date] = { kills: [], deaths: [], assists: [], kdRatio: [], winRate: [] };
      }
      
      dailyStats[date].kills.push(match.matchData.playerStats.kills);
      dailyStats[date].deaths.push(match.matchData.playerStats.deaths);
      dailyStats[date].assists.push(match.matchData.playerStats.assists);
      dailyStats[date].kdRatio.push(match.matchData.playerStats.kdRatio);
      dailyStats[date].winRate.push(match.matchData.result === 'Victory' ? 1 : 0);
    });
    
    // Calculate averages for each day
    const trends = Object.entries(dailyStats).map(([date, stats]) => ({
      date,
      averageKills: stats.kills.reduce((a, b) => a + b, 0) / stats.kills.length,
      averageDeaths: stats.deaths.reduce((a, b) => a + b, 0) / stats.deaths.length,
      averageAssists: stats.assists.reduce((a, b) => a + b, 0) / stats.assists.length,
      averageKDRatio: stats.kdRatio.reduce((a, b) => a + b, 0) / stats.kdRatio.length,
      winRate: (stats.winRate.reduce((a, b) => a + b, 0) / stats.winRate.length) * 100
    }));
    
    res.json(trends);
  } catch (error) {
    console.error('Error fetching player trends:', error);
    res.status(500).json({ error: 'Failed to fetch player trends' });
  }
});

// Get agent performance statistics
router.get('/agents', async (req, res) => {
  try {
    const agentStats = await Match.aggregate([
      {
        $group: {
          _id: '$matchData.playerStats.agent',
          totalGames: { $sum: 1 },
          totalWins: {
            $sum: { $cond: [{ $eq: ['$matchData.result', 'Victory'] }, 1, 0] }
          },
          averageKills: { $avg: '$matchData.playerStats.kills' },
          averageDeaths: { $avg: '$matchData.playerStats.deaths' },
          averageAssists: { $avg: '$matchData.playerStats.assists' },
          averageKDRatio: { $avg: '$matchData.playerStats.kdRatio' },
          averageCombatScore: { $avg: '$matchData.playerStats.combatScore' }
        }
      },
      {
        $addFields: {
          winRate: { $multiply: [{ $divide: ['$totalWins', '$totalGames'] }, 100] }
        }
      },
      {
        $sort: { totalGames: -1 }
      }
    ]);
    
    res.json(agentStats);
  } catch (error) {
    console.error('Error fetching agent stats:', error);
    res.status(500).json({ error: 'Failed to fetch agent stats' });
  }
});

module.exports = router;
