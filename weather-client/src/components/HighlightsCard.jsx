function HighlightsCard({
  title,
  value,
  icon
}) {
  return (
    <div className="highlight-card">
      {icon}

      <h3>{title}</h3>

      <p>{value}</p>
    </div>
  );
}

export default HighlightsCard;