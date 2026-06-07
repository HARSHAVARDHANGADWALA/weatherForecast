function StatCard({ title, value, unit, icon }) {
  return (
    <div className="stat-card glass">
      {icon}

      <h4>{title}</h4>

      <h2>
        {value}
        <span>{unit}</span>
      </h2>
    </div>
  );
}

export default StatCard;