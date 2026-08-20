const express = require('express');
const router = express.Router();
const { getAllStories, getChapter } = require('../controllers/storyController');

router.get('/stories', getAllStories);
router.get('/stories/:storyId/chapter/:chapterNumber', getChapter);

module.exports = router;