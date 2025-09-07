import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, RefreshCw, TrendingUp, Target, Trophy, Clock } from 'lucide-react';
import axios from 'axios';
import PlayerStats from '../components/PlayerStats';
import MatchHistory from '../components/MatchHistory';
import PerformanceChart from '../components/PerformanceChart';

const PlayerProfile = () => {
  const { riotId, tagline } = useParams();
  const navigate = useNavigate();
  const [player, setPlayer] = useState(null);
  const [matches, setMatches] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPlayerData();
  }, [riotId, tagline]);

  const fetchPlayerData = async () => {
    try {
      setIsLoading(true);
      const [playerResponse, matchesResponse] = await Promise.all([
        axios.get(`/api/players/${riotId}/${tagline}`),
        axios.get(`/api/players/${riotId}/${tagline}/matches`)
      ]);
      
      setPlayer(playerResponse.data);
      setMatches(matchesResponse.data.matches || []);
      setError('');
    } catch (error) {
      if (error.response?.data?.error) {
        setError(error.response.data.error);
      } else {
        setError('Failed to fetch player data');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateStats = async () => {
    try {
      setIsUpdating(true);
      const response = await axios.post(`/api/players/${riotId}/${tagline}/update`);
      setPlayer(response.data.player);
      
      // Refresh match history
      const matchesResponse = await axios.get(`/api/players/${riotId}/${tagline}/matches`);
      setMatches(matchesResponse.data.matches || []);
    } catch (error) {
      if (error.response?.data?.error) {
        setError(error.response.data.error);
      } else {
        setError('Failed to update player stats');
      }
    } finally {
      setIsUpdating(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-valorant-red"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center space-y-4">
        <div className="text-red-400 text-lg">{error}</div>
        <button
          onClick={() => navigate('/')}
          className="bg-valorant-red hover:bg-valorant-red/90 text-white px-6 py-2 rounded-lg"
        >
          Back to Home
        </button>
      </div>
    );
  }

  if (!player) {
    return (
      <div className="text-center">
        <div className="text-gray-400 text-lg">Player not found</div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Home</span>
        </button>
        
        <button
          onClick={handleUpdateStats}
          disabled={isUpdating}
          className="bg-valorant-red hover:bg-valorant-red/90 disabled:bg-valorant-red/50 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors"
        >
          {isUpdating ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              <span>Updating...</span>
            </>
          ) : (
            <>
              <RefreshCw className="h-4 w-4" />
              <span>Update Stats</span>
            </>
          )}
        </button>
      </div>

      {/* Player Info */}
      <div className="bg-valorant-light p-6 rounded-lg border border-valorant-red/20">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              {player.displayName}#{player.tagline}
            </h1>
            <div className="flex items-center space-x-4 text-gray-300">
              <span>Level {player.accountLevel || 'N/A'}</span>
              <span>•</span>
              <span className="text-valorant-red font-semibold">
                {player.currentRank?.tier || 'Unranked'} {player.currentRank?.rank || ''}
              </span>
              {player.currentRank?.rr && (
                <>
                  <span>•</span>
                  <span>{player.currentRank.rr} RR</span>
                </>
              )}
            </div>
          </div>
          
          <div className="text-right">
            <div className="text-2xl font-bold text-white">
              {(player.winRate || 0).toFixed(1)}%
            </div>
            <div className="text-gray-300">Win Rate</div>
          </div>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-white mb-1">
              {player.totalMatches || 0}
            </div>
            <div className="text-gray-300">Total Matches</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-white mb-1">
              {player.totalWins || 0}
            </div>
            <div className="text-gray-300">Wins</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-white mb-1">
              {(player.averageKills || 0).toFixed(1)}
            </div>
            <div className="text-gray-300">Avg Kills</div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-white mb-1">
              {(player.averageKDRatio || 0).toFixed(2)}
            </div>
            <div className="text-gray-300">K/D Ratio</div>
          </div>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="bg-valorant-light p-6 rounded-lg border border-valorant-red/20">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
          <TrendingUp className="h-6 w-6 text-valorant-red" />
          <span>Performance Trends</span>
        </h2>
        <PerformanceChart playerId={player._id} />
      </div>

      {/* Favorite Agents */}
      {player.favoriteAgents && player.favoriteAgents.length > 0 && (
        <div className="bg-valorant-light p-6 rounded-lg border border-valorant-red/20">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
            <Target className="h-6 w-6 text-valorant-red" />
            <span>Favorite Agents</span>
          </h2>
                      <div className="grid md:grid-cols-5 gap-4">
              {player.favoriteAgents.map((agent, index) => (
                <div key={index} className="text-center p-4 bg-valorant-dark rounded-lg">
                  <div className="text-lg font-semibold text-white mb-2">{agent.agent || agent}</div>
                  <div className="text-gray-300 text-sm mb-1">{agent.gamesPlayed || 'N/A'} games</div>
                  <div className="text-valorant-red font-semibold">{(agent.winRate || 0).toFixed(1)}%</div>
                </div>
              ))}
            </div>
        </div>
      )}

      {/* Match History */}
      <div className="bg-valorant-light p-6 rounded-lg border border-valorant-red/20">
        <h2 className="text-2xl font-bold text-white mb-6 flex items-center space-x-2">
          <Clock className="h-6 w-6 text-valorant-red" />
          <span>Recent Matches</span>
        </h2>
        <MatchHistory matches={matches} />
      </div>
    </div>
  );
};

export default PlayerProfile;

