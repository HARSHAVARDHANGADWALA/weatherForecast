import express from 'express';
import cors from 'cors';
import axios from 'axios';
import 'dotenv/config';

const app = express();
const PORT = process.env.PORT || 5000;
const API_KEY = process.env.WEATHER_API_KEY;

// Middleware
app.use(cors()); 
app.use(express.json());

// Main Route to fetch weather data securely
app.get('/api/weather', async (req, res) => {
  const { city } = req.query;

  if (!city) {
    return res.status(400).json({ error: 'City parameter is required' });
  }

  try {
    const response = await axios.get('https://api.weatherapi.com/v1/forecast.json', {
      params: {
        key: API_KEY,
        q: city,
        days: 7,
        aqi: 'yes'
      }
    });
    res.json(response.data);
  } catch (error) {
    console.error("Backend Error:", error.message);
    res.status(error.response?.status || 500).json({ error: 'Failed to fetch weather metrics' });
  }
});


// New Autocomplete Search Route
app.use(cors()); // Make sure CORS applies to this endpoint as well

app.get('/api/search', async (req, res) => {
  const { q } = req.query; // Takes the partial input string (e.g. "Hyd")

  if (!q || q.length < 2) {
    return res.json([]); // Return an empty array if query is too short
  }

  try {
    // Calls the official WeatherAPI autocomplete location endpoint
    const response = await axios.get('https://api.weatherapi.com/v1/search.json', {
      params: {
        key: API_KEY,
        q: q
      }
    });

    // Returns an array of matching villages, towns, and cities back to React
    res.json(response.data);
  } catch (error) {
    console.error("Autocomplete backend error:", error.message);
    res.json([]);
  }
});




app.listen(PORT, () => {
  console.log(`🚀 Weather server listening smoothly at http://localhost:${PORT}`);
});