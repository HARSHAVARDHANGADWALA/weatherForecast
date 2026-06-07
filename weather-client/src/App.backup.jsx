import { useState } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import "./App.css";

import CurrentWeatherSection from "./components/CurrentWeatherSection";
import WeeklyForecast from "./components/WeeklyForecast";
import HourlyChart from "./components/HourlyChart";
import { FaBars } from "react-icons/fa";

//backend imports
import {fetchWeatherData} from "./services/weatherService";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app">
      <div className="top-bar">
        <div className="mobile-menu">
          <button
            className="menu-icon"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            <FaBars size={25} />
          </button>
          <Navbar isMobileOpen={menuOpen} />
        </div>

        <SearchBar />
      </div>

      <CurrentWeatherSection />

      <WeeklyForecast />

      <HourlyChart />
    </div>
  );
}

export default App;
