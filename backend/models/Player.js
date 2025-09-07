const mongoose = require('mongoose');

const playerSchema = new mongoose.Schema({
  riotId: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  tagline: {
    type: String,
    required: true,
    trim: true
  },
  displayName: {
    type: String,
    required: true,
    trim: true
  },
  accountLevel: {
    type: Number,
    default: 0
  },
  currentRank: {
    tier: {
      type: String,
      enum: ['Unranked', 'Iron', 'Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Ascendant', 'Immortal', 'Radiant'],
      default: 'Unranked'
    },
    rank: {
      type: String,
      enum: ['1', '2', '3'],
      default: '1'
    },
    rr: {
      type: Number,
      default: 0
    }
  },
  lastUpdated: {
    type: Date,
    default: Date.now
  },
  totalMatches: {
    type: Number,
    default: 0
  },
  totalWins: {
    type: Number,
    default: 0
  },
  totalLosses: {
    type: Number,
    default: 0
  },
  winRate: {
    type: Number,
    default: 0
  },
  averageKills: {
    type: Number,
    default: 0
  },
  averageDeaths: {
    type: Number,
    default: 0
  },
  averageAssists: {
    type: Number,
    default: 0
  },
  averageKDRatio: {
    type: Number,
    default: 0
  },
  favoriteAgents: [{
    agent: String,
    gamesPlayed: Number,
    winRate: Number
  }]
}, {
  timestamps: true
});

// Compound index for riotId and tagline
playerSchema.index({ riotId: 1, tagline: 1 }, { unique: true });

module.exports = mongoose.model('Player', playerSchema);

