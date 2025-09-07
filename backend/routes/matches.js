const express = require('express');
const router = express.Router();
const Match = require('../models/Match');

// Get match by ID
router.get('/:matchId', async (req, res) => {
  try {
    const match = await Match.findById(req.params.matchId);
    if (!match) {
      return res.status(404).json({ error: 'Match not found' });
    }
    res.json(match);
  } catch (error) {
    console.error('Error fetching match:', error);
    res.status(500).json({ error: 'Failed to fetch match' });
  }
});

// Get recent matches across all players
router.get('/recent/all', async (req, res) => {
  try {
    const { limit = 20 } = req.query;
    const matches = await Match.find()
      .sort({ 'matchData.startTime': -1 })
      .limit(parseInt(limit))
      .populate('playerId', 'riotId tagline displayName');
    
    res.json(matches);
  } catch (error) {
    console.error('Error fetching recent matches:', error);
    res.status(500).json({ error: 'Failed to fetch recent matches' });
  }
});

module.exports = router;
