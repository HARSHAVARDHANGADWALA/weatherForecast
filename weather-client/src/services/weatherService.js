import axios from "axios";

// This is the direct URL to your local Express backend server
const BACKEND_URL = "http://localhost:5000/api/weather";
const SEARCH_URL = "http://localhost:5000/api/search"; // Points to the new search route
/**
 * Fetches weather data from our custom Node/Express backend
 * @param {string} city - The name of the city to look up (e.g., "Hyderabad")
 */
export const fetchWeatherData = async (city) => {
  try {
    // Send a GET request to http://localhost:5000/api/weather?city=YOUR_CITY
    const response = await axios.get(BACKEND_URL, {
      params: { city: city },
    });
    
    // Express responds with the exact JSON payload object from the Weather API
    return response.data; 
  } catch (error) {
    console.error("Error connecting frontend to backend server:", error);
    throw error;
  }
};
  // ─── NEW SUGGESTION FETCH DRIVER ───
export const fetchSuggestions = async (query) => {
  try {
    const response = await axios.get(SEARCH_URL, { params: { q: query } });
    return response.data; // Array of location objects
  } catch (error) {
    console.error("Error fetching suggestions:", error);
    return [];
  }
};