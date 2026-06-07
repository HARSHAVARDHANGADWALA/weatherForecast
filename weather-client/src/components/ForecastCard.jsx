import { FaCloudRain } from "react-icons/fa";

function ForecastCard({ day, temp }) {
  return (
    <div className="forecast-card glass">
      <h3>{day}</h3>

      <FaCloudRain size={30} />

      <p>{temp}°C</p>
    </div>
  );
}

export default ForecastCard;