import { FaCloudRain } from "react-icons/fa";

function ForecastDayCard({ day, high, low, icon }) {
  return (
    <div className="forecast-day">
      <h3>{day}</h3>
      <div className="forecast-icon">{icon || <FaCloudRain size={30} />}</div>
      <h4>
        {high}° | {low}°
      </h4>
    </div>
  );
}

export default ForecastDayCard;
