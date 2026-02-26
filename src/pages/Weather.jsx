import { useState, useEffect } from "react";

function Weather() {
  const [city, setCity] = useState("Jalandhar");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchWeather = async (cityName) => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=e963392523de99885b2c59657895fdb1&units=metric`
      );
      const data = await res.json();

      if (data.cod === 200) {
        setWeather(data);
      } else {
        setWeather(null);
        alert("City not found");
      }
    } catch (error) {
      console.error("Error fetching weather:", error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchWeather("Jalandhar");
  }, []);

  return (
    <div className="container py-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold">Global Weather</h1>
        <p className="lead text-muted">Real-time atmospheric insights from around the world</p>
      </div>

      <div className="search-container mb-5">
        <div className="input-group">
          <input
            type="text"
            className="form-control search-input"
            placeholder="Enter City Name..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && fetchWeather(city)}
          />
          <button
            onClick={() => fetchWeather(city)}
            className="btn btn-primary px-4 ms-2 rounded-pill shadow-sm"
          >
            Check Weather
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center my-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : weather && (
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card border-0 shadow-lg text-white text-center p-4 bg-dark"
              style={{
                borderRadius: "30px",
                background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)"
              }}>
              <div className="card-body">
                <h2 className="display-6 mb-0 fw-bold">{weather.name}</h2>
                <p className="text-info small mb-4">{new Date().toDateString()}</p>

                <div className="my-4">
                  <img
                    src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
                    alt="weather icon"
                    className="img-fluid"
                    style={{ width: "120px" }}
                  />
                  <h1 className="display-1 fw-light mb-0">{Math.round(weather.main.temp)}°C</h1>
                  <p className="h4 text-muted text-uppercase letter-spacing-2">{weather.weather[0].description}</p>
                </div>

                <div className="row mt-5 pt-3 border-top border-secondary">
                  <div className="col-4 border-end border-secondary">
                    <p className="mb-0 fw-bold text-info">{Math.round(weather.main.feels_like)}°C</p>
                    <p className="small text-muted mb-0">Feels Like</p>
                  </div>
                  <div className="col-4 border-end border-secondary">
                    <p className="mb-0 fw-bold text-info">{weather.main.humidity}%</p>
                    <p className="small text-muted mb-0">Humidity</p>
                  </div>
                  <div className="col-4">
                    <p className="mb-0 fw-bold text-info">{weather.wind.speed} m/s</p>
                    <p className="small text-muted mb-0">Wind</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Weather;
