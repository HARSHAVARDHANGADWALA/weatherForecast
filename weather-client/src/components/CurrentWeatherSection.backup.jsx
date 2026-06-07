import GlassCard from "./GlassCard";
import StatCard from "./StatCard";
import { FaCloudSun, FaWind, FaEye, FaSun, FaLeaf } from "react-icons/fa";
import { FaDroplet } from "react-icons/fa6";
import { FaLocationDot } from "react-icons/fa6";

function CurrentWeatherSection() {
  return (
    <GlassCard className="current-weather-panel"> 
      
        <div className="weather-meta">
          <div className="weather-meta-location">
          <FaLocationDot size={20} />
          <h3>Hyderabad, India</h3>
          </div>
          <p>Monday, 30 May 2026 | 10:39 AM</p>
        </div>
        <div className="current-weather-main">
          <div className="current-weather-content">
            <div className="weather-temp">
              <h1>32°<sup>c</sup></h1>
              
              <p>Feels like 35<sup>°</sup>C</p>
            </div>

              <div className="weather-status">
                <div className="status-icon">
                  <FaCloudSun size={80} />
            
                </div>
                <div className="weather-text">
                  <h2>Partly Cloudy</h2>
                  <div className="weather-note">Good day for a walk 😊</div>
                </div>
              </div>
        
          </div>
          <div className="current-weather-divider" />

          <div className="current-weather-stats">
            <StatCard title="Wind" value="12" unit="km/h" icon={<FaWind  />} />
            <StatCard title="Humidity" value="65" unit="%" icon={<FaDroplet />} />
            <StatCard title="Pressure" value="1012" unit="hPa" icon={<FaSun />} />
            <StatCard title="Visibility" value="10" unit="km" icon={<FaEye />} />
            <StatCard title="UV Index" value="5" unit="Moderate" icon={<FaSun />} />
            <StatCard title="Air Quality" value="85" unit="Good" icon={<FaLeaf />} />
          </div>
        </div>
    </GlassCard>
  );
}

export default CurrentWeatherSection;
