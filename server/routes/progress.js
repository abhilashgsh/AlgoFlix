const express = require('express');
const { saveProgress, getProgress } = require('../controllers/progressController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect); // All progress routes require authentication

router.route('/')
  .post(saveProgress)
  .get(getProgress);

module.exports = router;
