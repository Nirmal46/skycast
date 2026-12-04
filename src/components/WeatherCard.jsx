import { Droplets, Wind, Thermometer } from 'lucide-react';

export default function WeatherCard({ weather, unit }) {
  const temp = unit === 'fahrenheit' ? weather.temperature_2m * 9 / 5 + 32 : weather.temperature_2m;
  const feels = unit === 'fahrenheit' ? weather.apparent_temperature * 9 / 5 + 32 : weather.apparent_temperature;
  const suffix = unit === 'fahrenheit' ? '°F' : '°C';
  return <section className="weather-panel" aria-live="polite">
    <div className="weather-top"><div><p className="eyebrow">CURRENT CONDITIONS</p><h2>{weather.condition}</h2><p className="muted">Updated from Open-Meteo · {weather.timezone}</p></div><div className="weather-symbol" aria-hidden="true">{weather.weather_code === 0 ? '☀️' : weather.weather_code >= 61 ? '🌧️' : weather.weather_code >= 45 ? '🌫️' : '⛅'}</div></div>
    <div className="temperature">{Math.round(temp)}<span>{suffix}</span></div><p className="feels">Feels like {Math.round(feels)}{suffix}</p>
    <div className="metric-grid"><div className="metric"><Droplets/><div><span>Humidity</span><strong>{weather.relative_humidity_2m}%</strong></div></div><div className="metric"><Wind/><div><span>Wind speed</span><strong>{weather.wind_speed_10m} km/h</strong></div></div><div className="metric"><Thermometer/><div><span>Temperature</span><strong>{Math.round(temp)}{suffix}</strong></div></div></div>
  </section>;
}
