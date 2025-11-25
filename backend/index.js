const express = require('express');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

const movieRoutes = require('./routes/movies');

app.use('/api/movies', movieRoutes);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
