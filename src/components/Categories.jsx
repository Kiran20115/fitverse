import React from "react";
import { Link } from "react-router-dom";
import "../styles/categories.css";

function Categories() {
  return (
    <div className="categories">
      <h2>Explore Wellness Categories</h2>

      <div className="card-container">

        <Link to="/yoga" className="card">
          <img src="https://images.unsplash.com/photo-1545205597-3d9d02c29597" />
          <div className="card-content">
            <h3>Yoga & Mindfulness</h3>
            <p>Relax your body and calm your mind with guided yoga sessions.</p>
            <button>Explore Yoga</button>
          </div>
        </Link>

        <Link to="/workout" className="card">
          <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438" />
          <div className="card-content">
            <h3>Workout & Fitness</h3>
            <p>Boost strength and stamina with gym and cardio workouts.</p>
            <button>Explore Workout</button>
          </div>
        </Link>

        <Link to="/diet" className="card">
          <img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061" />
          <div className="card-content">
            <h3>Healthy Diet Plans</h3>
            <p>Discover balanced meals for a healthier lifestyle.</p>
            <button>Explore Diet</button>
          </div>
        </Link>

      </div>
    </div>
  );
}

export default Categories;