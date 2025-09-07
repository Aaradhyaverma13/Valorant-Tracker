# Valorant Tracker

A comprehensive web application for tracking and analyzing Valorant performance statistics, built with React, Node.js, and MongoDB. The app integrates with Riot Games' official API to provide real-time match data and performance analytics.

## Features

- **Player Search**: Look up any Valorant player by Riot ID and tagline
- **Real-time Stats**: Fetch live match data from Riot Games API
- **Performance Analytics**: Track K/D ratios, win rates, and performance trends
- **Match History**: View detailed match information and statistics
- **Leaderboards**: Compare performance with other players
- **Responsive Design**: Modern UI built with Tailwind CSS
- **Performance Charts**: Visualize your improvement over time

## Tech Stack

### Frontend
- React 18 with Hooks
- Tailwind CSS for styling
- Recharts for data visualization
- Lucide React for icons
- React Router for navigation

### Backend
- Node.js with Express
- MongoDB with Mongoose
- Riot Games API integration
- Rate limiting and security middleware

## Prerequisites

Before running this application, you'll need:

1. **Node.js** (v16 or higher)
2. **MongoDB** (local installation or MongoDB Atlas)
3. **Riot Games API Key** (get from [Riot Developer Portal](https://developer.riotgames.com/))

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd valorant-tracker
```

### 2. Install Dependencies

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install

# Return to root directory
cd ..
```

### 3. Environment Configuration

Create a `.env` file in the `backend` directory:

```bash
cd backend
cp env.example .env
```

Edit the `.env` file with your configuration:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/valorant-tracker

# Riot Games API
RIOT_API_KEY=your_riot_api_key_here

# Server Configuration
PORT=5000
NODE_ENV=development
```

### 4. Start MongoDB

If using local MongoDB:
```bash
# Start MongoDB service
mongod
```

Or use MongoDB Atlas (cloud service) and update the MONGODB_URI in your .env file.

### 5. Run the Application

#### Option 1: Run Both Frontend and Backend (Recommended)
```bash
# From the root directory
npm run dev
```

#### Option 2: Run Separately
```bash
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
npm run client
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

### Players
- `GET /api/players/:riotId/:tagline` - Get player information
- `POST /api/players/:riotId/:tagline/update` - Update player stats
- `GET /api/players/:riotId/:tagline/matches` - Get player match history

### Matches
- `GET /api/matches/:matchId` - Get match details
- `GET /api/matches/recent/all` - Get recent matches

### Statistics
- `GET /api/stats/global` - Get global platform statistics
- `GET /api/stats/player/:playerId/trends` - Get player performance trends
- `GET /api/stats/agents` - Get agent performance statistics

## Usage

1. **Search for a Player**: Enter a Riot ID and tagline (e.g., "PlayerName#NA1")
2. **View Statistics**: Browse player stats, match history, and performance metrics
3. **Update Data**: Click "Update Stats" to fetch the latest match data
4. **Explore Trends**: View performance charts and improvement over time
5. **Compare Performance**: Check leaderboards to see how you rank

## Future AI Integration

The application is designed with AI integration in mind. Planned features include:

- **Performance Analysis**: AI-powered insights into gameplay patterns
- **Improvement Recommendations**: Personalized tips based on your playstyle
- **Predictive Analytics**: Rank progression forecasting
- **Agent Recommendations**: AI suggestions for optimal agent selection
- **Strategy Insights**: Analysis of map-specific performance

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check your MONGODB_URI in the .env file
   - Verify network access if using MongoDB Atlas

2. **Riot API Errors**
   - Verify your API key is correct
   - Check API rate limits
   - Ensure the player exists and has public match data

3. **Port Conflicts**
   - Change the PORT in your .env file if 5000 is already in use
   - Update the proxy in frontend/package.json if you change the backend port

### Getting Help

- Check the browser console for frontend errors
- Check the terminal for backend errors
- Verify all environment variables are set correctly
- Ensure all dependencies are installed

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- [Riot Games](https://riotgames.com/) for providing the Valorant API
- [Valorant Community](https://playvalorant.com/) for inspiration
- Open source contributors and the gaming community

## Support

If you encounter any issues or have questions, please:

1. Check the troubleshooting section above
2. Search existing issues in the repository
3. Create a new issue with detailed information about your problem

---

**Note**: This application is for educational and personal use. Please respect Riot Games' terms of service and API usage guidelines.

