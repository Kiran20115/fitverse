import React from "react";
import "../styles/feedback.css";
import { Link } from "react-router-dom"; 

function Feedback() {
  return (
    <div className="feedback">
      <h2>What Our Users Say...</h2>

      <p className="feedback-sub">
        Real experiences from people improving their health with FitVerse
      </p>

      <div className="feedback-cards">

        <div className="feedback-card">
          <p>
            This app helped me stay consistent with yoga.
            Very easy to follow.
          </p>
          <span>-Priya Sharma</span>
        </div>

        <div className="feedback-card">
          <p>
            Workout videos are great and simple
            for beginners like me.
          </p>
          <span>-Rahul Patil</span>
        </div>

        <div className="feedback-card">
          <p>
            Diet plans are practical and easy
            to include in daily routine.
          </p>
          <span>-Anjali Verma</span>
        </div>

      </div>

      <p className="more">& many more...</p>

      <Link to="/feedback">
  <button className="share-btn">Share Your Experience</button>
</Link>
    </div>
  );
}

export default Feedback;