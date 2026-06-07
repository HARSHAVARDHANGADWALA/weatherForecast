import { FaCloudSun } from "react-icons/fa";

function Navbar({ isMobileOpen }) {
  return (
    <nav className={`navbar ${isMobileOpen ? "open" : ""}`}>
      <div className="logo">
        <FaCloudSun />
        <h2>Weather Forecast</h2>
      </div>
    </nav>
  );
}

export default Navbar;
