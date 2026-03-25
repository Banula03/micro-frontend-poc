const soundcloudService = require('../services/soundcloudService');
const youtubeService = require('../services/youtubeService');
const Track = require('../models/Track');

class MusicController {
  async search(req, res) {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ error: 'Search query is required' });
    }

    try {
      const results = await Promise.allSettled([
        soundcloudService.searchTracks(q),
        youtubeService.searchVideos(q)
      ]);

      const scTracks = results[0].status === 'fulfilled' ? results[0].value : [];
      const ytVideos = results[1].status === 'fulfilled' ? results[1].value : [];

      const normalizedSc = scTracks.map(track => ({
        ...track,
        platform: 'soundcloud'
      }));

      res.json([...normalizedSc, ...ytVideos]);
    } catch (error) {
      console.error('Unified Search Error:', error.message);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getRecommendations(req, res) {
    const { trackId, platform } = req.query;
    
    if (platform === 'youtube') {
      return res.json([]);
    }

    try {
      const recommendations = await soundcloudService.getRelatedTracks(trackId);
      res.json(recommendations.map(track => ({ ...track, platform: 'soundcloud' })));
    } catch (error) {
      console.error('Recommendations Error:', error.message);
      res.json([]);
    }
  }

  async getFavorites(req, res) {
    try {
      const favorites = await Track.find().sort({ savedAt: -1 });
      res.json(favorites);
    } catch (error) {
      console.error('Get Favorites Error:', error.message);
      res.status(500).json({ error: 'Failed to fetch favorites' });
    }
  }

  async saveFavorite(req, res) {
    const { trackId, title, artist, artwork_url, platform } = req.body;
    try {
      // Check if already exists
      const existing = await Track.findOne({ trackId, platform });
      if (existing) {
        return res.status(400).json({ error: 'Already in favorites' });
      }

      const newTrack = new Track({ trackId, title, artist, artwork_url, platform });
      await newTrack.save();
      res.status(201).json(newTrack);
    } catch (error) {
      console.error('Save Favorite Error:', error.message);
      res.status(500).json({ error: 'Failed to save favorite' });
    }
  }

  async removeFavorite(req, res) {
    const { id } = req.params; // Using the trackId from the URL
    try {
      await Track.deleteOne({ trackId: id });
      res.status(204).end();
    } catch (error) {
      console.error('Remove Favorite Error:', error.message);
      res.status(500).json({ error: 'Failed to remove favorite' });
    }
  }
}

module.exports = new MusicController();
