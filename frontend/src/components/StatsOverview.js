import React, { useState, useEffect } from 'react';
import { Users, Target, TrendingUp, Trophy } from 'lucide-react';
import axios from 'axios';

const StatsOverview = () => {
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await axios.get('/api/stats/global');
        setStats(response.data);
      } catch (error) {
        console.error('Failed to fetch global stats:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (isLoading) {
    return (
      <div className="grid md:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-valorant-light p-6 rounded-lg border border-valorant-red/20 animate-pulse">
            <div className="h-8 bg-gray-600 rounded mb-4"></div>
            <div className="h-6 bg-gray-600 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  if (!stats) {
    return null;
  }

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-white text-center">Platform Statistics</h2>
      
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-valorant-light p-6 rounded-lg border border-valorant-red/20 text-center">
          <div className="flex items-center justify-center mb-4">
            <Users className="h-8 w-8 text-valorant-red" />
          </div>
          <div className="text-3xl font-bold text-white mb-2">
            {stats.totalPlayers?.toLocaleString() || '0'}
          </div>
          <div className="text-gray-300">Total Players</div>
        </div>

        <div className="bg-valorant-light p-6 rounded-lg border border-valorant-red/20 text-center">
          <div className="flex items-center justify-center mb-4">
            <Target className="h-8 w-8 text-valorant-red" />
          </div>
          <div className="text-3xl font-bold text-white mb-2">
            {stats.totalMatches?.toLocaleString() || '0'}
          </div>
          <div className="text-gray-300">Matches Tracked</div>
        </div>

        <div className="bg-valorant-light p-6 rounded-lg border border-valorant-red/20 text-center">
          <div className="flex items-center justify-center mb-4">
            <TrendingUp className="h-8 w-8 text-valorant-red" />
          </div>
          <div className="text-3xl font-bold text-white mb-2">
            {stats.topKillers?.[0]?.averageKills?.toFixed(1) || '0'}
          </div>
          <div className="text-gray-300">Top Avg Kills</div>
        </div>

        <div className="bg-valorant-light p-6 rounded-lg border border-valorant-red/20 text-center">
          <div className="flex items-center justify-center mb-4">
            <Trophy className="h-8 w-8 text-valorant-red" />
          </div>
          <div className="text-3xl font-bold text-white mb-2">
            {stats.topWinRate?.[0]?.winRate?.toFixed(1) || '0'}%
          </div>
          <div className="text-gray-300">Best Win Rate</div>
        </div>
      </div>
    </div>
  );
};

export default StatsOverview;

