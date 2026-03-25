const axios = require('axios');
const { YOUTUBE_API_KEY } = require('../config/env');

class YouTubeService {
  async searchVideos(query) {
    if (!YOUTUBE_API_KEY) {
      console.warn('YouTube API Key is missing. Skipping YouTube search.');
      return [];
    }

    try {
      const response = await axios.get('https://www.googleapis.com/youtube/v3/search', {
        params: {
          part: 'snippet',
          q: query,
          type: 'video',
          videoCategoryId: '10', // Music
          maxResults: 100,
          key: YOUTUBE_API_KEY
        }
      });

      return response.data.items.map(item => ({
        id: item.id.videoId,
        title: item.snippet.title,
        artwork_url: item.snippet.thumbnails.high.url,
        user: { username: item.snippet.channelTitle },
        platform: 'youtube'
      }));
    } catch (error) {
      if (error.response) {
        // The request was made and the server responded with a status code
        const status = error.response.status;
        if (status === 403) {
          console.error('YouTube API Error: Quota exceeded or Access forbidden.');
        } else if (status === 400) {
          console.error('YouTube API Error: Invalid API key or Bad Request.');
        } else {
          console.error(`YouTube API Error: ${status} - ${error.response.data?.error?.message || error.message}`);
        }
      } else {
        console.error('YouTube Search Error:', error.message);
      }
      return []; // Return empty list on failure to keep search functional
    }
  }
}

module.exports = new YouTubeService();
