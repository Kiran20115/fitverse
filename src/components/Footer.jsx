import React from "react";
import "../styles/footer.css";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* 🌿 BRAND */}
        <div className="footer-section">
          <h2>🌿 FitVerse</h2>
          <p>
            Your daily companion for yoga, workouts, and
            healthy diet plans. Stay fit and live better.
          </p>
        </div>

        {/* 🔗 QUICK LINKS */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/auth">Login / Signup</Link></li>
            <li><Link to="/dashboard">Dashboard</Link></li>
          </ul>
        </div>

        {/* 📂 CATEGORIES */}
        <div className="footer-section">
          <h3>Categories</h3>
          <ul>
            <li><Link to="/yoga">Yoga</Link></li>
            <li><Link to="/workout">Workout</Link></li>
            <li><Link to="/diet">Diet</Link></li>
            <li><Link to="/feedback">Feedback</Link></li>
          </ul>
        </div>

        {/* 📞 CONTACT */}
        <div className="footer-section">
          <h3>Contact</h3>
          <ul>
            <li>support@fitverse.com</li>
            <li>+91 98765 43210</li>
          </ul>
        </div>

      </div>

      {/* 🔽 BOTTOM */}
      <div className="footer-bottom">
        © 2026 FitVerse. All rights reserved.
      </div>

    </footer>
  );
}

export default Footer;