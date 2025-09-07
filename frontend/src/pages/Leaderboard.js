import React, { useState, useEffect } from 'react';
import { Trophy, Target, TrendingUp, Users } from 'lucide-react';
import axios from 'axios';

const Leaderboard = () => {
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('kills');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get('/api/stats/global');
        setStats(response.data);
      } catch (error) {
        console.error('Failed to fetch leaderboard data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-valorant-red"></div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="text-center text-gray-400">
        <p>Failed to load leaderboard data</p>
      </div>
    );
  }

  const tabs = [
    { id: 'kills', label: 'Top Killers', icon: Target, data: stats.topKillers },
    { id: 'winrate', label: 'Best Win Rate', icon: Trophy, data: stats.topWinRate },
    { id: 'kdratio', label: 'Top K/D Ratio', icon: TrendingUp, data: stats.topKDRatio }
  ];

  const getRankColor = (index) => {
    if (index === 0) return 'text-yellow-400';
    if (index === 1) return 'text-gray-300';
    if (index === 2) return 'text-amber-600';
    return 'text-gray-400';
  };

  const getRankIcon = (index) => {
    if (index === 0) return '🥇';
    if (index === 1) return '🥈';
    if (index === 2) return '🥉';
    return `${index + 1}`;
  };

  const formatValue = (tabId, value) => {
    switch (tabId) {
      case 'kills':
        return value.averageKills?.toFixed(1) || '0';
      case 'winrate':
        return `${value.winRate?.toFixed(1) || '0'}%`;
      case 'kdratio':
        return value.averageKDRatio?.toFixed(2) || '0';
      default:
        return '0';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-white flex items-center justify-center space-x-3">
          <Trophy className="h-10 w-10 text-valorant-red" />
          <span>Leaderboard</span>
        </h1>
        <p className="text-xl text-gray-300">
          Compare your performance with the best players
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-valorant-light p-6 rounded-lg border border-valorant-red/20 text-center">
          <Users className="h-8 w-8 text-valorant-red mx-auto mb-3" />
          <div className="text-2xl font-bold text-white mb-1">
            {stats.totalPlayers?.toLocaleString() || '0'}
          </div>
          <div className="text-gray-300">Total Players</div>
        </div>
        
        <div className="bg-valorant-light p-6 rounded-lg border border-valorant-red/20 text-center">
          <Target className="h-8 w-8 text-valorant-red mx-auto mb-3" />
          <div className="text-2xl font-bold text-white mb-1">
            {stats.totalMatches?.toLocaleString() || '0'}
          </div>
          <div className="text-gray-300">Matches Tracked</div>
        </div>
        
        <div className="bg-valorant-light p-6 rounded-lg border border-valorant-red/20 text-center">
          <Trophy className="h-8 w-8 text-valorant-red mx-auto mb-3" />
          <div className="text-2xl font-bold text-white mb-1">
            {stats.topWinRate?.[0]?.winRate?.toFixed(1) || '0'}%
          </div>
          <div className="text-gray-300">Best Win Rate</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-valorant-light rounded-lg border border-valorant-red/20">
        <div className="flex border-b border-valorant-red/20">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 px-6 py-4 text-center font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-valorant-red text-white'
                  : 'text-gray-300 hover:text-white hover:bg-valorant-dark/50'
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <tab.icon className="h-5 w-5" />
                <span>{tab.label}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {tabs.map((tab) => (
            <div key={tab.id} className={activeTab === tab.id ? 'block' : 'hidden'}>
              <div className="space-y-3">
                {tab.data && tab.data.length > 0 ? (
                  tab.data.map((player, index) => (
                    <div
                      key={`${player.riotId}-${player.tagline}`}
                      className="flex items-center justify-between p-4 bg-valorant-dark rounded-lg hover:bg-valorant-dark/80 transition-colors"
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`text-2xl font-bold ${getRankColor(index)}`}>
                          {getRankIcon(index)}
                        </div>
                        <div>
                          <div className="text-white font-semibold">
                            {player.displayName}#{player.tagline}
                          </div>
                          <div className="text-gray-400 text-sm">
                            {tab.id === 'winrate' && `${player.totalMatches} matches`}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-valorant-red">
                          {formatValue(tab.id, player)}
                        </div>
                        <div className="text-gray-400 text-sm">
                          {tab.id === 'kills' && 'avg kills'}
                          {tab.id === 'winrate' && 'win rate'}
                          {tab.id === 'kdratio' && 'K/D ratio'}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-400">
                    <p>No data available</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;

