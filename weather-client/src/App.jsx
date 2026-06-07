import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import CurrentWeatherSection from "./components/CurrentWeatherSection";
import WeeklyForecast from "./components/WeeklyForecast";
import HourlyChart from "./components/HourlyChart";

// Import our new backend bridge function
import { fetchWeatherData } from "./services/weatherService";
import { FaBars } from "react-icons/fa";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [city, setCity] = useState("Bangalore"); // Starting default city
  const [weatherData, setWeatherData] = useState(null); // Holds the backend data payload
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // This automatically runs whenever the "city" variable changes
  useEffect(() => {
    const getLiveWeather = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch data from our Node server
        const data = await fetchWeatherData(city);
        setWeatherData(data);
      } catch (err) {
        setError("City not found or server is down. Try again!");
      } finally {
        setLoading(false);
      }
    };

    getLiveWeather();
  }, [city]);


  const getBackgroundClass = () => {
    if (!weatherData || !weatherData.current) return "bg-default";

    const condition = weatherData.current.condition.text.toLowerCase();
    
    // Check if your API payload uses a 1 for day and 0 for night
    // If using Open-Meteo or WeatherAPI, this is typically standard
    const isDay = weatherData.current.is_day !== 0; 

    if (!isDay) {
      return "bg-night";
    }

    if (condition.includes("sunny") || condition.includes("clear")) {
      return "bg-sunny-morning"; // This will match your gorgeous current screenshot image!
    } else if (condition.includes("cloud") || condition.includes("overcast")) {
      return "bg-cloudy";
    } else if (condition.includes("rain") || condition.includes("drizzle") || condition.includes("shower")) {
      return "bg-rainy";
    } else if (condition.includes("thunder") || condition.includes("storm")) {
      return "bg-thunderstorm";
    }

    return "bg-sunny-morning"; // Default fallback
  };

  

  return (
    <div className={`app ${getBackgroundClass()}`}>
      <div className="top-bar">
        <div className="mobile-menu">
          <button className="menu-icon" onClick={() => setMenuOpen((p) => !p)} aria-label="Toggle menu">
            <FaBars size={25} />
          </button>
          <Navbar isMobileOpen={menuOpen} />
        </div>

        {/* Pass down setCity so typing a new city requests new data */}
        <SearchBar onSearch={setCity} />
      </div>

      {loading && <div style={{ color: "#fff", padding: "2rem", textAlign: "center" }}>Updating radar metrics...</div>}
      {error && <div style={{ color: "#ff7675", padding: "2rem", textAlign: "center" }}>{error}</div>}

      {/* Your original layout code blocks, now safely fed by the real data object */}
      {!loading && weatherData && (
        <>
          <CurrentWeatherSection data={weatherData} />
          <WeeklyForecast data={weatherData.forecast.forecastday} />
          <HourlyChart data={weatherData.forecast.forecastday[0].hour} city={city} />
        </>
      )}
    </div>
  );
}

export default App; 