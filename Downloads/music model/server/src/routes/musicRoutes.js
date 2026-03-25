const express = require('express');
const router = express.Router();
const musicController = require('../controllers/musicController');

router.get('/search', (req, res) => musicController.search(req, res));
router.get('/recommendations', (req, res) => musicController.getRecommendations(req, res));

// Favorites CRUD
router.get('/favorites', (req, res) => musicController.getFavorites(req, res));
router.post('/favorites', (req, res) => musicController.saveFavorite(req, res));
router.delete('/favorites/:id', (req, res) => musicController.removeFavorite(req, res));

module.exports = router;
