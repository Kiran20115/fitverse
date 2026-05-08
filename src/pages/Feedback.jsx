import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/feedback.css";

function Feedback() {

  const [name, setName] = useState("");
  const [rating, setRating] = useState(5);
  const [message, setMessage] = useState("");
  const [allFeedback, setAllFeedback] = useState([]);

  // 📥 Fetch feedback
  useEffect(() => {
  fetch("http://localhost:5000/api/users/feedback")
    .then(res => res.json())
    .then(data => {
      if (Array.isArray(data)) {
        setAllFeedback(data);
      } else {
        console.log("Not array:", data);
        setAllFeedback([]); // fallback
      }
    })
    .catch(err => {
      console.log(err);
      setAllFeedback([]);
    });
}, []);
  // 📤 Submit feedback
  const handleSubmit = async () => {
    if (!name || !message) return alert("Please fill all fields");

    await fetch("http://localhost:5000/api/users/feedback", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, rating, message })
    });

    alert("Feedback submitted 💚");

    setName("");
    setMessage("");

    // refresh
    window.location.reload();
  };

  return (
    <>
      <Navbar />

      <div className="feedback-container">

        <h1>⭐ Share Your Experience</h1>

        <div className="feedback-form">

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <select value={rating} onChange={(e) => setRating(e.target.value)}>
            <option value="5">⭐⭐⭐⭐⭐</option>
            <option value="4">⭐⭐⭐⭐</option>
            <option value="3">⭐⭐⭐</option>
            <option value="2">⭐⭐</option>
            <option value="1">⭐</option>
          </select>

          <textarea
            placeholder="Write your feedback..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          ></textarea>

          <button onClick={handleSubmit}>Submit</button>

        </div>

        <h2>💬 What users say</h2>

        <div className="feedback-list">
          {Array.isArray(allFeedback) && allFeedback.map((f, i) => (
            <div key={i} className="feedback-card">
              <h4>{f.name}</h4>
              <p>{"⭐".repeat(f.rating)}</p>
              <p>{f.message}</p>
            </div>
          ))}
        </div>

      </div>

      <Footer />
    </>
  );
}

export default Feedback;