import React from 'react';
import { Target, Brain, TrendingUp, Shield, Zap, Users } from 'lucide-react';

const About = () => {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold text-white">About Valorant Tracker</h1>
        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
          A comprehensive platform for tracking and analyzing your Valorant performance, 
          built with modern web technologies and designed to help you improve your gameplay.
        </p>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-valorant-light p-6 rounded-lg border border-valorant-red/20">
          <div className="flex items-center space-x-3 mb-4">
            <Target className="h-8 w-8 text-valorant-red" />
            <h3 className="text-xl font-semibold text-white">Real-time Statistics</h3>
          </div>
          <p className="text-gray-300">
            Get instant access to your match statistics, K/D ratios, win rates, and more. 
            All data is fetched directly from Riot Games' official API for accuracy.
          </p>
        </div>

        <div className="bg-valorant-light p-6 rounded-lg border border-valorant-red/20">
          <div className="flex items-center space-x-3 mb-4">
            <TrendingUp className="h-8 w-8 text-valorant-red" />
            <h3 className="text-xl font-semibold text-white">Performance Analytics</h3>
          </div>
          <p className="text-gray-300">
            Track your improvement over time with detailed performance charts and trends. 
            Analyze your performance across different maps, agents, and game modes.
          </p>
        </div>

        <div className="bg-valorant-light p-6 rounded-lg border border-valorant-red/20">
          <div className="flex items-center space-x-3 mb-4">
            <Users className="h-8 w-8 text-valorant-red" />
            <h3 className="text-xl font-semibold text-white">Community Features</h3>
          </div>
          <p className="text-gray-300">
            Compare your performance with other players on the leaderboards. 
            See how you rank in kills, win rate, K/D ratio, and more.
          </p>
        </div>

        <div className="bg-valorant-light p-6 rounded-lg border border-valorant-red/20">
          <div className="flex items-center space-x-3 mb-4">
            <Shield className="h-8 w-8 text-valorant-red" />
            <h3 className="text-xl font-semibold text-white">Privacy & Security</h3>
          </div>
          <p className="text-gray-300">
            Your data is secure and private. We only store publicly available match data 
            and never access your personal account information.
          </p>
        </div>
      </div>

      {/* AI Integration Section */}
      <div className="bg-gradient-to-r from-valorant-red/10 to-purple-500/10 p-8 rounded-lg border border-valorant-red/20">
        <div className="text-center space-y-6">
          <div className="flex items-center justify-center space-x-3">
            <Brain className="h-12 w-12 text-valorant-red" />
            <h2 className="text-3xl font-bold text-white">AI-Powered Insights</h2>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Coming soon! We're working on advanced AI features to provide personalized 
            improvement recommendations and performance analysis.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-8">
          <div className="bg-valorant-dark/50 p-6 rounded-lg text-center">
            <Zap className="h-8 w-8 text-yellow-400 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">Smart Analysis</h3>
            <p className="text-gray-300 text-sm">
              AI algorithms will analyze your gameplay patterns and identify areas for improvement
            </p>
          </div>

          <div className="bg-valorant-dark/50 p-6 rounded-lg text-center">
            <Target className="h-8 w-8 text-green-400 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">Personalized Tips</h3>
            <p className="text-gray-300 text-sm">
              Get custom recommendations based on your playstyle, agent preferences, and performance
            </p>
          </div>

          <div className="bg-valorant-dark/50 p-6 rounded-lg text-center">
            <TrendingUp className="h-8 w-8 text-blue-400 mx-auto mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">Predictive Analytics</h3>
            <p className="text-gray-300 text-sm">
              Forecast your rank progression and identify optimal strategies for climbing
            </p>
          </div>
        </div>
      </div>

      {/* Technology Stack */}
      <div className="bg-valorant-light p-8 rounded-lg border border-valorant-red/20">
        <h2 className="text-3xl font-bold text-white text-center mb-8">Built With</h2>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-white mb-2">Frontend</div>
            <div className="text-gray-300 space-y-1">
              <div>React 18</div>
              <div>Tailwind CSS</div>
              <div>Recharts</div>
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-white mb-2">Backend</div>
            <div className="text-gray-300 space-y-1">
              <div>Node.js</div>
              <div>Express</div>
              <div>MongoDB</div>
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-white mb-2">APIs</div>
            <div className="text-gray-300 space-y-1">
              <div>Riot Games API</div>
              <div>Valorant API</div>
              <div>Rate Limiting</div>
            </div>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-white mb-2">Features</div>
            <div className="text-gray-300 space-y-1">
              <div>Real-time Data</div>
              <div>Performance Charts</div>
              <div>Match History</div>
            </div>
          </div>
        </div>
      </div>

      {/* Getting Started */}
      <div className="bg-valorant-light p-8 rounded-lg border border-valorant-red/20">
        <h2 className="text-3xl font-bold text-white text-center mb-8">Getting Started</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-valorant-red/20 rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl font-bold text-valorant-red">1</span>
            </div>
            <h3 className="text-xl font-semibold text-white">Enter Your Riot ID</h3>
            <p className="text-gray-300">
              Input your Riot ID and tagline in the format "PlayerName#Tagline"
            </p>
          </div>
          
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-valorant-red/20 rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl font-bold text-valorant-red">2</span>
            </div>
            <h3 className="text-xl font-semibold text-white">View Your Stats</h3>
            <p className="text-gray-300">
              Browse your performance metrics, match history, and favorite agents
            </p>
          </div>
          
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-valorant-red/20 rounded-full flex items-center justify-center mx-auto">
              <span className="text-2xl font-bold text-valorant-red">3</span>
            </div>
            <h3 className="text-xl font-semibold text-white">Track Progress</h3>
            <p className="text-gray-300">
              Monitor your improvement over time and compare with other players
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;

