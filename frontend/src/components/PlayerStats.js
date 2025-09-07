import React from 'react';
import { Target, Trophy, Clock, TrendingUp } from 'lucide-react';

const PlayerStats = ({ player }) => {
  if (!player) return null;

  const stats = [
    {
      label: 'Account Level',
      value: player.accountLevel || 'N/A',
      icon: Target,
      color: 'text-blue-400'
    },
    {
      label: 'Current Rank',
      value: player.currentRank || 'Unranked',
      icon: Trophy,
      color: 'text-yellow-400'
    },
    {
      label: 'Total Matches',
      value: player.totalMatches || 0,
      icon: Clock,
      color: 'text-green-400'
    },
    {
      label: 'Win Rate',
      value: `${(player.winRate || 0).toFixed(1)}%`,
      icon: TrendingUp,
      color: 'text-purple-400'
    }
  ];

  const performanceStats = [
    {
      label: 'Average Kills',
      value: (player.averageKills || 0).toFixed(1),
      color: 'text-green-400'
    },
    {
      label: 'Average Deaths',
      value: (player.averageDeaths || 0).toFixed(1),
      color: 'text-red-400'
    },
    {
      label: 'Average Assists',
      value: (player.averageAssists || 0).toFixed(1),
      color: 'text-blue-400'
    },
    {
      label: 'K/D Ratio',
      value: (player.averageKDRatio || 0).toFixed(2),
      color: 'text-yellow-400'
    }
  ];

  return (
    <div className="space-y-6">
      {/* General Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const IconComponent = stat.icon;
          return (
            <div key={index} className="bg-valorant-light p-4 rounded-lg text-center">
              <IconComponent className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          );
        })}
      </div>

      {/* Performance Stats */}
      <div className="bg-valorant-light p-6 rounded-lg">
        <h3 className="text-xl font-semibold text-white mb-4">Performance Statistics</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {performanceStats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Favorite Agents */}
      {player.favoriteAgents && player.favoriteAgents.length > 0 && (
        <div className="bg-valorant-light p-6 rounded-lg">
          <h3 className="text-xl font-semibold text-white mb-4">Favorite Agents</h3>
          <div className="flex flex-wrap gap-2">
            {player.favoriteAgents.map((agent, index) => (
              <span
                key={index}
                className="bg-valorant-red/20 text-valorant-red px-3 py-1 rounded-full text-sm font-medium"
              >
                {agent}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Last Updated */}
      <div className="text-center text-gray-400 text-sm">
        Last updated: {player.lastUpdated ? new Date(player.lastUpdated).toLocaleString() : 'Never'}
      </div>
    </div>
  );
};

export default PlayerStats;
