"use client"

import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import "./styles/header.css";

const Header = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { path: "/", label: "Bosh sahifa" },
    { path: "/about", label: "Biz haqimizda" },
    { path: "/menu", label: "Menyu" },
    { path: "/contact", label: "Aloqa" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="header">
      {/* Top bar */}
      <div className="header-top">
        <div className="container">
          <div className="contact-info">
            <span>📞 +998 90 123 45 67</span>
            <span>📧 info@bistrobliss.uz</span>
          </div>
          <div className="social-links">
            <a href="#" className="social-link">📘</a>
            <a href="#" className="social-link">📷</a>
            <a href="#" className="social-link">🐦</a>
            <a href="#" className="social-link">💼</a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="header-main">
        <div className="container">
          <Link to="/" className="logo">
            <span className="logo-icon">🍽️</span>
            <span className="logo-text">Bistro Bliss</span>
          </Link>

          <nav className={`nav ${isMenuOpen ? "nav-open" : ""}`}>
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link ${isActive(item.path) ? "active" : ""}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <Link to="/booking" className="btn-primary">Bron qilish</Link>
          </div>

          <button
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Mobil menyu tugmasi"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
