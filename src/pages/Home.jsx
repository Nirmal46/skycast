import { useEffect, useState } from 'react';
import { MapPin, RefreshCw, Sun, Moon } from 'lucide-react';
import { CITIES, fetchWeather } from '../services/weatherApi.js';
import { usePreferences } from '../context/PreferencesContext.jsx';
import WeatherCard from '../components/WeatherCard.jsx';

export default function Home() {
  const [cityName, setCityName] = useState('Kathmandu');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [refreshCount, setRefreshCount] = useState(0);
  const { unit, theme, updatePreference } = usePreferences();

  useEffect(() => {
    const city = CITIES.find(item => item.name === cityName);
    const controller = new AbortController();
    setLoading(true); setError('');
    fetchWeather(city, controller.signal)
      .then(setWeather)
      .catch(err => { if (err.name !== 'AbortError') setError('Unable to load weather. Check your connection and try again.'); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [cityName, refreshCount]);

  const selectedCity = CITIES.find(city => city.name === cityName);
  return <div className="page-wrap"><section className="hero"><div><p className="eyebrow">YOUR DAILY WEATHER BRIEFING</p><h1>See the day<br/><em>more clearly.</em></h1><p className="hero-copy">Real-time conditions for the places that matter to you.</p></div><div className="hero-orb" aria-hidden="true">☀️</div></section>
    <section className="controls panel"><div className="location-control"><label htmlFor="city-select"><MapPin size={16}/> Choose a city</label><select id="city-select" value={cityName} onChange={e => setCityName(e.target.value)}>{CITIES.map(city => <option key={city.name} value={city.name}>{city.name}, {city.country}</option>)}</select></div>
      <div className="preference-controls"><div className="unit-toggle" role="group" aria-label="Temperature unit"><button className={unit === 'celsius' ? 'active' : ''} onClick={() => updatePreference('unit','celsius')}>°C</button><button className={unit === 'fahrenheit' ? 'active' : ''} onClick={() => updatePreference('unit','fahrenheit')}>°F</button></div><button className="icon-button" onClick={() => updatePreference('theme', theme === 'dark' ? 'light' : 'dark')} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>{theme === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}</button></div>
    </section>
    <div className="section-heading"><div><p className="eyebrow">WEATHER NOW</p><h2>{selectedCity.name}<span>, {selectedCity.country}</span></h2></div><button className="refresh" onClick={() => setRefreshCount(count => count + 1)} aria-label="Refresh weather"><RefreshCw size={16}/> Live data</button></div>
    {loading && <div className="panel status">Loading current weather for {cityName}…</div>}
    {error && <div className="panel error" role="alert">{error}</div>}
    {!loading && weather && <WeatherCard weather={weather} unit={unit}/>}
    <p className="data-note">Weather data supplied by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer">Open-Meteo</a>. Temperature unit and theme are saved on this device.</p>
  </div>;
}
