import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Target, TrendingUp, Users, Trophy } from 'lucide-react';
import PlayerSearch from '../components/PlayerSearch';
import StatsOverview from '../components/StatsOverview';

const Home = () => {
  const navigate = useNavigate();
  const [searchResults, setSearchResults] = useState(null);

  const handlePlayerSearch = (player) => {
    setSearchResults(player);
    navigate(`/player/${player.riotId}/${player.tagline}`);
  };

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-6">
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-bold text-white">
            Track Your
            <span className="text-valorant-red"> Valorant</span>
            <br />
            Performance
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Enter your Riot ID to get detailed stats, match history, and AI-powered insights 
            to improve your gameplay.
          </p>
        </div>
        
        <div className="max-w-md mx-auto">
          <PlayerSearch onPlayerFound={handlePlayerSearch} />
        </div>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-valorant-light p-6 rounded-lg border border-valorant-red/20 hover:border-valorant-red/40 transition-colors">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-valorant-red/20 rounded-lg">
              <Target className="h-6 w-6 text-valorant-red" />
            </div>
            <h3 className="text-xl font-semibold text-white">Real-time Stats</h3>
          </div>
          <p className="text-gray-300">
            Get your latest match statistics, K/D ratios, and performance metrics 
            directly from the Riot Games API.
          </p>
        </div>

        <div className="bg-valorant-light p-6 rounded-lg border border-valorant-red/20 hover:border-valorant-red/40 transition-colors">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-valorant-red/20 rounded-lg">
              <TrendingUp className="h-6 w-6 text-valorant-red" />
            </div>
            <h3 className="text-xl font-semibold text-white">Performance Trends</h3>
          </div>
          <p className="text-gray-300">
            Track your improvement over time with detailed analytics and 
            performance trends across different maps and agents.
          </p>
        </div>

        <div className="bg-valorant-light p-6 rounded-lg border border-valorant-red/20 hover:border-valorant-red/40 transition-colors">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-valorant-red/20 rounded-lg">
              <Trophy className="h-6 w-6 text-valorant-red" />
            </div>
            <h3 className="text-xl font-semibold text-white">Leaderboards</h3>
          </div>
          <p className="text-gray-300">
            Compare your performance with other players and climb the 
            leaderboards in various categories.
          </p>
        </div>
      </div>

      {/* Stats Overview */}
      <StatsOverview />

      {/* How It Works */}
      <div className="bg-valorant-light p-8 rounded-lg border border-valorant-red/20">
        <h2 className="text-3xl font-bold text-white text-center mb-8">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-valorant-red/20 rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl font-bold text-valorant-red">1</span>
            </div>
            <h3 className="text-xl font-semibold text-white">Enter Your Riot ID</h3>
            <p className="text-gray-300">
              Input your Riot ID and tagline (e.g., "PlayerName#NA1")
            </p>
          </div>
          
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-valorant-red/20 rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl font-bold text-valorant-red">2</span>
            </div>
            <h3 className="text-xl font-semibold text-white">Fetch Your Data</h3>
            <p className="text-gray-300">
              We'll retrieve your match history and stats from Riot's servers
            </p>
          </div>
          
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-valorant-red/20 rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl font-bold text-valorant-red">3</span>
            </div>
            <h3 className="text-xl font-semibold text-white">Analyze & Improve</h3>
            <p className="text-gray-300">
              Get insights, track progress, and discover areas for improvement
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;

