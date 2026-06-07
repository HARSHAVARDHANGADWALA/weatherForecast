import { useState } from "react";
import GlassCard from "./GlassCard";

// 1. Accept the live "data" prop from App.jsx (this contains the 24-hour breakdown array)
function HourlyChart({ data, city }) {
  const [isFahrenheit, setIsFahrenheit] = useState(false);

  // 2. Fallback to your original mock structure if data hasn't loaded yet, otherwise use live server metrics
  const hours = data ? data.map((h) => {
    // Convert 24h format (e.g., "2026-05-30 00:00") to cleanly display "12 AM", "1 AM", etc.
    const rawTime = new Date(h.time).getHours();
    const ampm = rawTime >= 12 ? "PM" : "AM";
    const displayHour = rawTime % 12 === 0 ? 12 : rawTime % 12;
    
    return {
      time: `${displayHour} ${ampm}`,
      temp: h.temp_c,
      iconUrl: h.condition.icon // Real weather status icon layout
    };
  }) : [];

  const convertTemp = (celsius) => {
    return isFahrenheit ? Math.round((celsius * 9) / 5 + 32) : celsius;
  };

  const displayTemps = hours.map((h) => convertTemp(h.temp));
  const minTemp = Math.min(...displayTemps);
  const maxTemp = Math.max(...displayTemps);
  const tempRange = maxTemp - minTemp || 1;

  const svgHeight = 250;
  const svgWidth = hours.length * 55;
  const padding = 40;
  const graphHeight = svgHeight - padding * 2;

  const points = displayTemps
    .map((temp, idx) => {
      const x = padding + idx * 55 + 27;
      const y = svgHeight - padding - ((temp - minTemp) / tempRange) * graphHeight;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <GlassCard className="chart-panel">
      <div className="chart-header">
        <h2>Next 24 Hours in {city}</h2>
        <div className="unit-toggle">
          <button className={!isFahrenheit ? "active" : ""} onClick={() => setIsFahrenheit(false)}>°C</button>
          <button className={isFahrenheit ? "active" : ""} onClick={() => setIsFahrenheit(true)}>°F</button>
        </div>
      </div>

      <div className="chart-preview" style={{ overflowX: "auto" }}>
        <svg
          className="chart-svg"
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          preserveAspectRatio="none"
          style={{ width: "1320px", height: "280px" }} // Allows clear scrolling across the 24h path
        >
          {/* Grid lines */}
          {[0, 1, 2, 3, 4].map((i) => {
            const y = svgHeight - padding - (i / 4) * graphHeight;
            return (
              <line
                key={`grid-${i}`}
                x1={padding}
                y1={y}
                x2={svgWidth - padding}
                y2={y}
                stroke="rgba(255,255,255,0.06)"
                strokeWidth="1"
              />
            );
          })}

          {/* Temperature line */}
          <polyline
            points={points}
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Gradient definitions */}
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#5dade2" stopOpacity="1" />
              <stop offset="100%" stopColor="#f39c12" stopOpacity="1" />
            </linearGradient>
          </defs>

          {/* Temperature dots, labels, and icons */}
          {displayTemps.map((temp, idx) => {
            const x = padding + idx * 55 + 27;
            const y = svgHeight - padding - ((temp - minTemp) / tempRange) * graphHeight;
            return (
              <g key={`temp-${idx}`}>
                <text x={x} y={y - 12} textAnchor="middle" fill="rgba(255,255,255,0.9)" fontSize="12" fontWeight="500">
                  {temp}°
                </text>
                <circle cx={x} cy={y} r="4" fill="rgba(255,255,255,0.9)" />
                
                {/* Dynamically loads matching API layout condition icons inside the SVG grid mapping */}
                <foreignObject x={x - 10} y={y + 12} width="20" height="20">
                  <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                    <img src={hours[idx].iconUrl} alt="hourly status" width="18" height="18" />
                  </div>
                </foreignObject>
              </g>
            );
          })}
        </svg>

        {/* Time labels at 3-hour intervals */}
        <div className="hour-row">
          {hours.map((hour, idx) => {
            if (idx % 3 !== 0) return null;
            return (
              <div key={`${hour.time}-${idx}`} className="hour-point" style={{ flex: `3`, textAlign: "center" }}>
                <span style={{ display: "block", fontSize: "0.85rem", color: "rgba(248, 251, 255, 0.8)", marginTop: "0.5rem" }}>
                  {hour.time}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </GlassCard>
  );
}

export default HourlyChart;