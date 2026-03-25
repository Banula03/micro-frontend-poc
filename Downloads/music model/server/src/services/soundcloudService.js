const axios = require('axios');
const { SOUNDCLOUD_CLIENT_ID } = require('../config/env');

class SoundCloudService {
  async searchTracks(query) {
    try {
      const response = await axios.get(`https://api-v2.soundcloud.com/search/tracks`, {
        params: {
          q: query,
          client_id: SOUNDCLOUD_CLIENT_ID,
          limit: 100
        }
      });
      return response.data.collection;
    } catch (error) {
      console.error('SoundCloud Search Error:', error.message);
      throw new Error('Failed to fetch from SoundCloud');
    }
  }

  async getRelatedTracks(trackId) {
    try {
      const response = await axios.get(`https://api-v2.soundcloud.com/tracks/${trackId}/related`, {
        params: {
          client_id: SOUNDCLOUD_CLIENT_ID,
          limit: 100,
          pages: 1
        }
      });
      return response.data.collection;
    } catch (error) {
      console.error('SoundCloud Recommendations Error:', error.message);
      return []; // Return empty instead of throwing to prevent 500
    }
  }
}

module.exports = new SoundCloudService();
