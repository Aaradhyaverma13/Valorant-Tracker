const mongoose = require('mongoose');

const matchSchema = new mongoose.Schema({
  matchId: {
    type: String,
    required: true,
    unique: true
  },
  playerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Player',
    required: true
  },
  matchData: {
    map: String,
    mode: String,
    startTime: Date,
    endTime: Date,
    duration: Number,
    result: {
      type: String,
      enum: ['Victory', 'Defeat', 'Draw'],
      required: true
    },
    score: {
      teamScore: Number,
      enemyScore: Number
    },
    playerStats: {
      agent: String,
      kills: Number,
      deaths: Number,
      assists: Number,
      kdRatio: Number,
      headshots: Number,
      headshotPercentage: Number,
      damageDealt: Number,
      damageReceived: Number,
      utilityDamage: Number,
      firstBloods: Number,
      plants: Number,
      defuses: Number,
      econRating: Number,
      combatScore: Number,
      averageScore: Number
    },
    teamStats: {
      teamKills: Number,
      teamDeaths: Number,
      teamAssists: Number,
      teamDamage: Number
    }
  },
  rankInfo: {
    tier: String,
    rank: String,
    rr: Number,
    rrChange: Number
  }
}, {
  timestamps: true
});

// Index for efficient queries
matchSchema.index({ playerId: 1, 'matchData.startTime': -1 });
matchSchema.index({ matchId: 1 });

module.exports = mongoose.model('Match', matchSchema);

