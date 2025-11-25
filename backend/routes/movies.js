const express = require('express');
const router = express.Router();
const movieController = require('../controllers/movieController');

// @route   GET api/movies
// @desc    Get all movies
// @access  Public
router.get('/', movieController.getMovies);

// @route   GET api/movies/:id
// @desc    Get a single movie by ID
// @access  Public
router.get('/:id', movieController.getMovieById);

module.exports = router;
