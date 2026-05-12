import React, { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "c1c79a6cd06abcf9d41a1f4f1fba846f";

  const getWeather = async () => {
    if (city === "") {
      setError("Please enter a city");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setWeather(null);

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();
      setWeather(data);

    } catch (err) {
      setError(err.message);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">

      <div className="weather-card">

        <h1>☁ Weather</h1>
        <p className="subtitle">
          Search real-time weather updates
        </p>

        <div className="search-box">
          <input
            type="text"
            placeholder="Enter city name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <button onClick={getWeather}>
            Search
          </button>
        </div>

        {loading && (
          <p className="loading">Loading...</p>
        )}

        {error && (
          <p className="error">{error}</p>
        )}

        {weather && (
          <div className="weather-info">

            <h2>{weather.name}</h2>

            <div className="temp">
              {Math.round(weather.main.temp)}°C
            </div>

            <p className="condition">
              {weather.weather[0].description}
            </p>

            <div className="details">
              <div className="detail-box">
                <span>💧 Humidity</span>
                <h3>{weather.main.humidity}%</h3>
              </div>

              <div className="detail-box">
                <span>🌬 Wind</span>
                <h3>{weather.wind.speed} m/s</h3>
              </div>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}

export default App;