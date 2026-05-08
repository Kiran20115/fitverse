import React, { useState } from "react";

function Chatbot() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  const handleSend = () => {
  const msg = message.toLowerCase();

  let reply = "I'm here to help 😊";
  let detectedConditions = [];

  // 🔥 SMART PATTERN MATCHING (UPDATED)

  const patterns = {
    back: ["back pain", "lower back", "spine", "back hurts"],
    leg: ["leg pain", "knee", "thigh", "calf"],
    hand: ["hand pain", "wrist", "arm", "shoulder"],
    stomach: ["stomach pain", "abs pain", "belly pain", "cramps"],
    fatigue: ["tired", "low energy", "exhausted", "weak"]
  };

  // 🧠 detect conditions
  Object.keys(patterns).forEach(condition => {
    patterns[condition].forEach(word => {
      if (msg.includes(word)) {
        detectedConditions.push(condition);
      }
    });
  });

  // remove duplicates
  detectedConditions = [...new Set(detectedConditions)];

  // save
  if (detectedConditions.length > 0) {
    localStorage.setItem(
      "todayCondition",
      JSON.stringify(detectedConditions)
    );
  }

  // 🎯 SMART REPLY
  if (detectedConditions.includes("back")) {
    reply = "Avoid heavy back exercises.";
  }
  if (detectedConditions.includes("leg")) {
    reply += " Avoid intense leg workouts.";
  }
  if (detectedConditions.includes("stomach")) {
    reply += " Avoid core/abs workouts.";
  }
  if (detectedConditions.includes("fatigue")) {
    reply += " Keep it light and take rest.";
  }
  if (detectedConditions.length === 0) {
    reply = "You seem fine! Stay active 💪";
  }

  setResponse(reply);
};

  return (
    <div style={{
      position: "fixed",
      bottom: "20px",
      right: "20px",
      width: "300px",
      background: "#fff",
      padding: "15px",
      borderRadius: "10px",
      boxShadow: "0 0 10px rgba(0,0,0,0.2)"
    }}>
      <h4>FitVerse AI 🤖</h4>

      <input
        type="text"
        placeholder="How are you feeling?"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        style={{ width: "100%", marginBottom: "10px" }}
      />

      <button onClick={handleSend}>Send</button>

      <p style={{ marginTop: "10px" }}>{response}</p>
    </div>
  );
}

export default Chatbot;