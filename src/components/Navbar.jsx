import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg glass-nav sticky-top">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="me-2">
            <rect width="40" height="40" rx="8" fill="#4F46E5" />
            <path d="M12 20L18 26L28 14" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="20" cy="20" r="15" stroke="white" strokeWidth="2" strokeDasharray="4 4" />
          </svg>
          <span className="fw-bold tracking-tight">API HUB</span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <Link className="nav-link fw-bold px-3" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-bold px-3" to="/about">About</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link fw-bold px-3" to="/contact">Contact</Link>
            </li>
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle fw-bold px-3 bg-primary text-white rounded-pill ms-lg-3 mt-2 mt-lg-0"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                APIs Explorer
              </a>
              <ul className="dropdown-menu dropdown-menu-end p-2 mt-2">
                <li><Link className="dropdown-item rounded p-2" to="/movies">🎬 Movies</Link></li>
                <li><Link className="dropdown-item rounded p-2" to="/recipes">🍲 Food & Recipes</Link></li>
                <li><Link className="dropdown-item rounded p-2" to="/shopping">🛒 Shopping</Link></li>
                <li><Link className="dropdown-item rounded p-2" to="/weather">☁️ Weather</Link></li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
