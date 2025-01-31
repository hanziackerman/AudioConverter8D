const express = require('express');
const router = express.Router();
const videoController = require('../controllers/video.controller');

// Route pour convertir une vidéo YouTube en audio 3D
router.post('/process', videoController.processVideo);

module.exports = router; 