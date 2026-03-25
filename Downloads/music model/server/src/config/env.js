const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../../.env') });

module.exports = {
  PORT: process.env.PORT || 5000,
  SOUNDCLOUD_CLIENT_ID: process.env.SOUNDCLOUD_CLIENT_ID || 'yU0pI5aA5a5a5a5a5a5a5a5a5a5a5a5a',
  YOUTUBE_API_KEY: process.env.NEXT_PUBLIC_YT_API_KEY || process.env.YOUTUBE_API_KEY || '',
  MONGODB_URI: process.env.MONGODB_URI || 'mongodb://localhost:27017/music-model'
};
