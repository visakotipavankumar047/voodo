const movies = require('../movies.json');

// @desc    Get all movies
// @route   GET /api/movies
// @access  Public
const getMovies = (req, res) => {
  res.json(movies);
};

// @desc    Get a single movie by ID
// @route   GET /api/movies/:id
// @access  Public
const getMovieById = (req, res) => {
  const movie = movies.find((m) => m._id === req.params.id);

  if (!movie) {
    return res.status(404).json({ msg: 'Movie not found' });
  }

  res.json(movie);
};

module.exports = {
  getMovies,
  getMovieById,
};
