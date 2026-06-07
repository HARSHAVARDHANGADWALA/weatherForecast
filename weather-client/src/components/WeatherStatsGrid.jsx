import {
  FaWind,
  FaEye,
  FaSun
} from "react-icons/fa";

import { FaDroplet } from "react-icons/fa6";

import StatCard from "./StatCard";

function WeatherStatsGrid() {
  return (
    <div className="stats-grid">

      <StatCard
        title="Wind"
        value="12"
        unit="km/h"
        icon={<FaWind />}
      />

      <StatCard
        title="Humidity"
        value="65"
        unit="%"
        icon={<FaDroplet />}
      />

      <StatCard
        title="Visibility"
        value="10"
        unit="km"
        icon={<FaEye />}
      />

      <StatCard
        title="UV Index"
        value="5"
        unit=""
        icon={<FaSun />}
      />

    </div>
  );
}

export default WeatherStatsGrid;