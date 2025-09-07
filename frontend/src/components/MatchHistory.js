import React from 'react';
import { MapPin, Clock, Target } from 'lucide-react';

const MatchHistory = ({ matches }) => {
  if (!matches || matches.length === 0) {
    return (
      <div className="text-center py-8 text-gray-400">
        <Target className="h-12 w-12 mx-auto mb-4 opacity-50" />
        <p>No matches found</p>
      </div>
    );
  }

  const formatDuration = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-valorant-red/20">
            <th className="text-left py-3 px-4 text-gray-300 font-medium">Result</th>
            <th className="text-left py-3 px-4 text-gray-300 font-medium">Map</th>
            <th className="text-left py-3 px-4 text-gray-300 font-medium">Agent</th>
            <th className="text-left py-3 px-4 text-gray-300 font-medium">K/D/A</th>
            <th className="text-left py-3 px-4 text-gray-300 font-medium">Score</th>
            <th className="text-left py-3 px-4 text-gray-300 font-medium">Duration</th>
            <th className="text-left py-3 px-4 text-gray-300 font-medium">Date</th>
          </tr>
        </thead>
        <tbody>
          {matches.map((match) => (
            <tr key={match._id} className="border-b border-valorant-red/10 hover:bg-valorant-dark/50 transition-colors">
              <td className="py-3 px-4">
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                  match.matchData.result === 'Victory' 
                    ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                    : 'bg-red-500/20 text-red-300 border border-red-500/30'
                }`}>
                  {match.matchData.result}
                </span>
              </td>
              <td className="py-3 px-4 text-white">
                <div className="flex items-center space-x-2">
                  <MapPin className="h-4 w-4 text-gray-400" />
                  <span>{match.matchData.map}</span>
                </div>
              </td>
              <td className="py-3 px-4 text-white">{match.matchData.playerStats.agent}</td>
              <td className="py-3 px-4 text-white">
                <span className="text-green-400">{match.matchData.playerStats.kills}</span>
                <span className="text-gray-400">/</span>
                <span className="text-red-400">{match.matchData.playerStats.deaths}</span>
                <span className="text-gray-400">/</span>
                <span className="text-blue-400">{match.matchData.playerStats.assists}</span>
              </td>
              <td className="py-3 px-4 text-white">
                <span className="text-green-400">{match.matchData.score.teamScore}</span>
                <span className="text-gray-400"> - </span>
                <span className="text-red-400">{match.matchData.score.enemyScore}</span>
              </td>
              <td className="py-3 px-4 text-gray-300">
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{formatDuration(match.matchData.duration)}</span>
                </div>
              </td>
              <td className="py-3 px-4 text-gray-300">{formatDate(match.matchData.startTime)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default MatchHistory;

