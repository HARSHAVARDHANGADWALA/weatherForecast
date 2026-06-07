import ForecastDayCard from "./ForecastDayCard";
import GlassCard from "./GlassCard";

// 1. Accept the "data" prop containing the 7-day forecast array
function WeeklyForecast({ data }) {
  // Simple array helper to map dates to short day names (Mon, Tue, etc.)
  const getDayName = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { weekday: "short" });
  };

  return (
    <GlassCard className="weekly-forecast">
      {/* 2. Map dynamically over the live 7 days from the API array */}
      {data?.map((dayData, index) => (
        <ForecastDayCard
          key={index}
          day={getDayName(dayData.date)}
          high={Math.round(dayData.day.maxtemp_c)}
          low={Math.round(dayData.day.mintemp_c)}
          // Uses the condition icon URL directly from the weather dataset
          icon={<img src={dayData.day.condition.icon} alt="forecast icon" width="40" />}
        />
      ))}
    </GlassCard>
  );
}

export default WeeklyForecast;