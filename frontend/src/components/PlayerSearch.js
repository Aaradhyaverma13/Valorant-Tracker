import React, { useState } from 'react';
import { Search, AlertCircle } from 'lucide-react';
import axios from 'axios';

const PlayerSearch = ({ onPlayerFound }) => {
  const [riotId, setRiotId] = useState('');
  const [tagline, setTagline] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!riotId.trim() || !tagline.trim()) {
      setError('Please enter both Riot ID and tagline');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const response = await axios.get(`/api/players/${riotId.trim()}/${tagline.trim()}`);
      onPlayerFound(response.data);
    } catch (error) {
      if (error.response?.data?.error) {
        setError(error.response.data.error);
      } else {
        setError('Failed to fetch player data. Please check your Riot ID and try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Riot ID (e.g., PlayerName)"
              value={riotId}
              onChange={(e) => setRiotId(e.target.value)}
              className="w-full px-4 py-3 bg-valorant-light border border-valorant-red/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-valorant-red focus:ring-2 focus:ring-valorant-red/20"
              disabled={isLoading}
            />
          </div>
          <div className="flex-1">
            <input
              type="text"
              placeholder="Tagline (e.g., NA1)"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className="w-full px-4 py-3 bg-valorant-light border border-valorant-red/30 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-valorant-red focus:ring-2 focus:ring-valorant-red/20"
              disabled={isLoading}
            />
          </div>
        </div>
        
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-valorant-red hover:bg-valorant-red/90 disabled:bg-valorant-red/50 text-white font-semibold py-3 px-6 rounded-lg transition-colors flex items-center justify-center space-x-2"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>Searching...</span>
            </>
          ) : (
            <>
              <Search className="h-5 w-5" />
              <span>Search Player</span>
            </>
          )}
        </button>
      </form>

      {error && (
        <div className="mt-4 p-3 bg-red-500/20 border border-red-500/30 rounded-lg flex items-center space-x-2 text-red-300">
          <AlertCircle className="h-5 w-5" />
          <span>{error}</span>
        </div>
      )}

      <div className="mt-4 text-center text-sm text-gray-400">
        <p>Example: PlayerName#NA1</p>
        <p className="mt-1">Riot ID: PlayerName | Tagline: NA1</p>
      </div>
    </div>
  );
};

export default PlayerSearch;

