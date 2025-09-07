const axios = require('axios');

class RiotApiService {
  constructor() {
    this.apiKey = process.env.RIOT_API_KEY;
    this.baseUrl = 'https://americas.api.riotgames.com';
    this.valorantUrl = 'https://americas.api.riotgames.com/val';
    
    if (!this.apiKey) {
      console.warn('RIOT_API_KEY not found in environment variables');
    }
  }

  // Get player account info by Riot ID and tagline
  async getPlayerAccount(riotId, tagline) {
    try {
      const response = await axios.get(
        `${this.baseUrl}/riot/account/v1/accounts/by-riot-id/${riotId}/${tagline}`,
        {
          headers: {
            'X-Riot-Token': this.apiKey
          }
        }
      );
      return response.data;
    } catch (error) {
      if (error.response?.status === 404) {
        throw new Error('Player not found');
      }
      throw new Error(`Failed to fetch player account: ${error.message}`);
    }
  }

  // Get Valorant player info by PUUID
  async getValorantPlayer(puuid) {
    try {
      const response = await axios.get(
        `${this.valorantUrl}/player/v2/players/${puuid}`,
        {
          headers: {
            'X-Riot-Token': this.apiKey
          }
        }
      );
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch Valorant player: ${error.message}`);
    }
  }

  // Get player's match history
  async getMatchHistory(puuid, startIndex = 0, endIndex = 20) {
    try {
      const response = await axios.get(
        `${this.valorantUrl}/match/v1/matches/by-puuid/${puuid}/ids?startIndex=${startIndex}&endIndex=${endIndex}`,
        {
          headers: {
            'X-Riot-Token': this.apiKey
          }
        }
      );
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch match history: ${error.message}`);
    }
  }

  // Get detailed match info by match ID
  async getMatchDetails(matchId) {
    try {
      const response = await axios.get(
        `${this.valorantUrl}/match/v1/matches/${matchId}`,
        {
          headers: {
            'X-Riot-Token': this.apiKey
          }
        }
      );
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch match details: ${error.message}`);
    }
  }

  // Get player's competitive updates (rank info)
  async getCompetitiveUpdates(puuid, startIndex = 0, endIndex = 20) {
    try {
      const response = await axios.get(
        `${this.valorantUrl}/mmr/v1/players/${puuid}/competitiveupdates?startIndex=${startIndex}&endIndex=${endIndex}`,
        {
          headers: {
            'X-Riot-Token': this.apiKey
          }
        }
      );
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch competitive updates: ${error.message}`);
    }
  }

  // Get player's MMR info
  async getPlayerMMR(puuid) {
    try {
      const response = await axios.get(
        `${this.valorantUrl}/mmr/v1/players/${puuid}`,
        {
          headers: {
            'X-Riot-Token': this.apiKey
          }
        }
      );
      return response.data;
    } catch (error) {
      throw new Error(`Failed to fetch MMR info: ${error.message}`);
    }
  }

  // Helper method to extract player stats from match data
  extractPlayerStats(matchData, puuid) {
    const player = matchData.players.find(p => p.puuid === puuid);
    if (!player) return null;

    const playerStats = player.stats;
    const team = matchData.teams.find(t => t.teamId === player.teamId);

    return {
      agent: player.character,
      kills: playerStats.kills,
      deaths: playerStats.deaths,
      assists: playerStats.assists,
      kdRatio: playerStats.kills / Math.max(playerStats.deaths, 1),
      headshots: playerStats.headshots,
      headshotPercentage: (playerStats.headshots / Math.max(playerStats.shots, 1)) * 100,
      damageDealt: playerStats.damage.made,
      damageReceived: playerStats.damage.received,
      utilityDamage: playerStats.damage.utility,
      firstBloods: playerStats.firstBloods,
      plants: playerStats.plantDefuses.planted,
      defuses: playerStats.plantDefuses.defused,
      econRating: playerStats.economy.spent,
      combatScore: playerStats.score,
      averageScore: playerStats.score / Math.max(matchData.roundResults.length, 1)
    };
  }

  // Helper method to extract team stats
  extractTeamStats(matchData, teamId) {
    const team = matchData.teams.find(t => t.teamId === teamId);
    if (!team) return null;

    return {
      teamKills: team.players.reduce((sum, p) => sum + p.stats.kills, 0),
      teamDeaths: team.players.reduce((sum, p) => sum + p.stats.deaths, 0),
      teamAssists: team.players.reduce((sum, p) => sum + p.stats.assists, 0),
      teamDamage: team.players.reduce((sum, p) => sum + p.stats.damage.made, 0)
    };
  }
}

module.exports = new RiotApiService();

