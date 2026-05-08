import React from "react";
import { Link } from "react-router-dom";
import "../styles/navbar.css";

const user = JSON.parse(localStorage.getItem("user"));

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">🌿 FitVerse</div>

      <div className="nav-right">
        <Link to="/" className="nav-item">Home</Link>

        <div className="dropdown">
          <span className="nav-item">Explore ▾</span>

          <div className="dropdown-menu">
            <Link to="/yoga"><p>Yoga</p></Link>
            <Link to="/workout"><p>Workout</p></Link>
            <Link to="/diet"><p>Diet</p></Link>
          </div>
        </div>

        {user ? (
  <Link to="/dashboard">
    <button className="login-btn">Account</button>
  </Link>
) : (
  <Link to="/login">
    <button className="login-btn">Login</button>
  </Link>
)}

      </div>
    </nav>
  );
}

export default Navbar;