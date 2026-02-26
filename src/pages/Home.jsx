import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      {/* 🚀 Hero Section / Carousel */}
      <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>
        <div className="carousel-inner">
          <div className="carousel-item active hero-section" style={{ minHeight: "500px" }}>
            <div className="container h-100 d-flex flex-column justify-content-center align-items-center text-center">
              <h1 className="display-2 fw-bold mb-4">Ultimate Movie Hub</h1>
              <p className="lead mb-4 col-md-8">Explore thousands of movies, reviews, and ratings from the world's most comprehensive movie database API.</p>
              <Link to="/movies" className="btn btn-primary btn-lg rounded-pill shadow">Explore Movies</Link>
            </div>
          </div>
          <div className="carousel-item hero-section" style={{ minHeight: "500px", background: "linear-gradient(135deg, #4338ca 0%, #1e1b4b 100%)" }}>
            <div className="container h-100 d-flex flex-column justify-content-center align-items-center text-center">
              <h1 className="display-2 fw-bold mb-4">Global Weather Insights</h1>
              <p className="lead mb-4 col-md-8">Real-time weather data for any city on the planet. Accurate, fast, and beautifully presented.</p>
              <Link to="/weather" className="btn btn-info btn-lg rounded-pill shadow text-white">Check Weather</Link>
            </div>
          </div>
          <div className="carousel-item hero-section" style={{ minHeight: "500px", background: "linear-gradient(135deg, #059669 0%, #064e3b 100%)" }}>
            <div className="container h-100 d-flex flex-column justify-content-center align-items-center text-center">
              <h1 className="display-2 fw-bold mb-4">Premium Shopping API</h1>
              <p className="lead mb-4 col-md-8">Discover top products, prices, and shopping trends powered by our advanced ecommerce integration.</p>
              <Link to="/shopping" className="btn btn-success btn-lg rounded-pill shadow">Go Shopping</Link>
            </div>
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      {/* 🛠️ Services Section */}
      <div className="container py-5 my-5">
        <div className="text-center mb-5">
          <h2 className="display-4 fw-bold">Our Powerful APIs</h2>
          <div className="mx-auto" style={{ width: "60px", height: "4px", backgroundColor: "var(--primary-color)" }}></div>
        </div>

        <div className="row g-4">
          <div className="col-md-6 col-lg-3">
            <div className="card h-100 api-card shadow-sm">
              <div className="card-body text-center p-4">
                <div className="h1 mb-3">🌤️</div>
                <h3 className="h4 card-title mb-3">Weather</h3>
                <p className="card-text text-muted mb-4">Get instant weather updates for any location worldwide with detailed metrics.</p>
                <Link to="/weather" className="btn btn-outline-primary rounded-pill w-100">Try Weather API</Link>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="card h-100 api-card shadow-sm">
              <div className="card-body text-center p-4">
                <div className="h1 mb-3">🎬</div>
                <h3 className="h4 card-title mb-3">Movies</h3>
                <p className="card-text text-muted mb-4">Search for any movie and get posters, release years, and more from OMDB.</p>
                <Link to="/movies" className="btn btn-outline-primary rounded-pill w-100">Try Movie API</Link>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="card h-100 api-card shadow-sm">
              <div className="card-body text-center p-4">
                <div className="h1 mb-3">🥘</div>
                <h3 className="h4 card-title mb-3">Recipes</h3>
                <p className="card-text text-muted mb-4">Explore delicious food recipes and cooking instructions from around the world.</p>
                <Link to="/recipes" className="btn btn-outline-primary rounded-pill w-100">Try Food API</Link>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <div className="card h-100 api-card shadow-sm">
              <div className="card-body text-center p-4">
                <div className="h1 mb-3">🛍️</div>
                <h3 className="h4 card-title mb-3">Shopping</h3>
                <p className="card-text text-muted mb-4">Access a vast catalog of products with our new Premium Shopping API integration.</p>
                <Link to="/shopping" className="btn btn-outline-primary rounded-pill w-100">Try Shopping API</Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 📬 Footer */}
      <footer className="bg-dark text-white py-5">
        <div className="container">
          <div className="row">
            <div className="col-md-4 mb-4">
              <h4 className="fw-bold text-primary mb-3">API HUB</h4>
              <p className="text-muted">The one-stop shop for all your data needs. We provide high-quality API integrations for developers and users alike.</p>
            </div>
            <div className="col-md-4 mb-4">
              <h5 className="mb-3">Quick Links</h5>
              <ul className="list-unstyled">
                <li><Link to="/" className="text-muted text-decoration-none">Home</Link></li>
                <li><Link to="/about" className="text-muted text-decoration-none">About Us</Link></li>
                <li><Link to="/contact" className="text-muted text-decoration-none">Contact</Link></li>
              </ul>
            </div>
            <div className="col-md-4 mb-4">
              <h5 className="mb-3">Stay Connected</h5>
              <div className="d-flex gap-3">
                <a href="#" className="text-muted"><i className="bi bi-facebook"></i></a>
                <a href="#" className="text-muted"><i className="bi bi-twitter"></i></a>
                <a href="#" className="text-muted"><i className="bi bi-linkedin"></i></a>
              </div>
            </div>
          </div>
          <hr className="bg-secondary" />
          <div className="text-center text-muted small">
            &copy; 2026 API HUB. All rights reserved. Premium Design by Antigravity.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
