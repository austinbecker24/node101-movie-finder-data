const express = require('express');
const morgan = require('morgan');
const axios = require('axios');

const app = express();

// Our local cache object
const cache = {};

app.use(morgan('dev'));

app.get('/', (req, res) => {
  // Identify if we are searching by ID (i) or Title (t)
  const key = req.query.i || req.query.t;

  // 1. Check if the data is already in the cache
  if (cache[key]) {
    return res.status(200).send(cache[key]);
  }

  // 2. If not in cache, fetch from OMDB
  // Note: We use req.query directly to pass through whatever 'i' or 't' was provided
  axios.get('http://www.omdbapi.com/', {
    params: {
      ...req.query,
      apikey: '716ce349'
    }
  })
  .then(response => {
    // Store data in cache using the i or t value as the key
    cache[key] = response.data;
    // Send the data back
    res.status(200).send(response.data);
  })
  .catch(err => {
    console.error("API Error:", err.message);
    res.status(500).send("Internal Server Error");
  });
});

module.exports = app;