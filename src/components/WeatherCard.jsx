import '../styles/WeatherCard.css'

export const WeatherCard = ({ weather }) => {

  const bgClasses = {
    Clear: 'bg-sunny',
    Clouds: 'bg-cloudy',
    Rain: 'bg-rainy',
    Snow: 'bg-snowy',
    Thunderstorm: 'bg-stormy'
  };


  if (!weather) return null;
  const currentBg = bgClasses[weather.weather[0].main] || 'bg-default';
  return (
    <div className="app-container">

    <div className={`weather-card ${currentBg}`}>
      <h2>{weather.name}</h2>
      <div className="temp-main">
        {Math.round(weather.main.temp)}°C
      </div>
      <p className="description">{weather.weather[0].description}</p>
      
      <div className="sun-info">
        <div className="sun-item">🌅 Sunrise: {new Date(weather.sys.sunrise * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
        <div className="sun-item">🌇 Sunset: {new Date(weather.sys.sunset * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
      </div>
    </div>
    </div>
  );
};
