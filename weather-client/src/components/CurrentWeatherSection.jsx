import GlassCard from "./GlassCard";
import StatCard from "./StatCard";
import { FaCloudSun, FaWind, FaEye, FaSun, FaLeaf } from "react-icons/fa";
import { FaDroplet, FaLocationDot } from "react-icons/fa6";

// 1. We accept the "data" prop sent down by App.jsx
function CurrentWeatherSection({ data }) {
  // 2. Extract the live 'current' status and 'location' safely from the payload
  const { current, location } = data;

  return (
    <GlassCard className="current-weather-panel"> 
        <div className="weather-meta">
          <div className="weather-meta-location">
            <FaLocationDot size={20} />
            {/* 3. Maps real location text dynamically */}
            <h3>{location?.name}, {location?.region ? `${location.region}, ` : ""}{location?.country}</h3>
          </div>
          <p>{location?.localtime}</p>
        </div>

        <div className="current-weather-main">
          <div className="current-weather-content">
            <div className="weather-temp">
              {/* 4. Rounds and displays the live Celsius temperature */}
              <h1>{Math.round(current?.temp_c)}°<sup>c</sup></h1>
              <p>Feels like {Math.round(current?.feelslike_c)}°C</p>
            </div>

            <div className="weather-status">
              <div className="status-icon">
                {/* 5. Dynamically pulls the live cloud/rain icon matching the weather text */}
                <img src={current?.condition?.icon} alt={current?.condition?.text} width="80" />
              </div>
              <div className="weather-text">
                <h2>{current?.condition?.text}</h2>
                <div className="weather-note">
                  {current?.uv > 5 ? "Wear some sunscreen! ☀️" : "Good day for a walk 😊"}
                </div>
              </div>
            </div>
          </div>
          
          <div className="current-weather-divider" />

          <div className="current-weather-stats">
            {/* 6. Sends the live numerical API metrics into your existing StatCards */}
            <StatCard title="Wind" value={current?.wind_kph} unit="km/h" icon={<FaWind />} />
            <StatCard title="Humidity" value={current?.humidity} unit="%" icon={<FaDroplet />} />
            <StatCard title="Pressure" value={current?.pressure_mb} unit="hPa" icon={<FaSun />} />
            <StatCard title="Visibility" value={current?.vis_km} unit="km" icon={<FaEye />} />
            <StatCard title="UV Index" value={current?.uv} unit="Index" icon={<FaSun />} />
            <StatCard title="Air Quality" value={current?.air_quality?.["us-epa-index"] || 1} unit="EPA" icon={<FaLeaf />} />
          </div>
        </div>
    </GlassCard>
  );
}

export default CurrentWeatherSection;