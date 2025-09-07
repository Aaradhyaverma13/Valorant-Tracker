import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Target, Trophy, Info } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className="bg-valorant-light border-b border-valorant-red/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Target className="h-8 w-8 text-valorant-red" />
            <span className="text-xl font-bold text-white">Valorant Tracker</span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/')
                  ? 'bg-valorant-red text-white'
                  : 'text-gray-300 hover:text-white hover:bg-valorant-light/50'
              }`}
            >
              <Target className="h-4 w-4" />
              <span>Home</span>
            </Link>
            
            <Link
              to="/leaderboard"
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/leaderboard')
                  ? 'bg-valorant-red text-white'
                  : 'text-gray-300 hover:text-white hover:bg-valorant-light/50'
              }`}
            >
              <Trophy className="h-4 w-4" />
              <span>Leaderboard</span>
            </Link>
            
            <Link
              to="/about"
              className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/about')
                  ? 'bg-valorant-red text-white'
                  : 'text-gray-300 hover:text-white hover:bg-valorant-light/50'
              }`}
            >
              <Info className="h-4 w-4" />
              <span>About</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

