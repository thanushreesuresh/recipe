// Create an Express server that:
// - loads dotenv
// - connects to MongoDB using mongoose with process.env.MONGODB_URI
// - uses CORS and express.json()
// - mounts routes from './routes/recipes'
// - listens on process.env.PORT or 5000
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const recipeRoutes = require('./routes/recipes');
// create express app and use middlewares
const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/recipes', recipeRoutes);

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGODB_URI)

  .then(() => {
    console.log('MongoDB Connected Successfully!');

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Error connecting to MongoDB:', error);
  });
  // connect to MongoDB and start server
  
