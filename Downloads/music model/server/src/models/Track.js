const mongoose = require('mongoose');

const TrackSchema = new mongoose.Schema({
  trackId: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  artist: {
    type: String,
    required: true,
  },
  artwork_url: {
    type: String,
  },
  platform: {
    type: String,
    enum: ['soundcloud', 'youtube'],
    required: true,
  },
  savedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Track', TrackSchema);
