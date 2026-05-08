import React, { useState } from "react";

function Routine() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [plan, setPlan] = useState("");

  const generatePlan = () => {
    if (!user) {
      setPlan("Please login to see your routine");
      return;
    }

    let routine = "";

    // 🎯 Based on goal
    if (user.goal === "weight loss") {
      routine = "Cardio + Light Diet";
    } else if (user.goal === "fitness") {
      routine = "Full Body Workout";
    } else {
      routine = "Yoga + Meditation";
    }

    // ⚠️ Based on injury
    if (user.injury === "leg") {
      routine += " (Avoid leg exercises)";
    }

    setPlan(routine);
  };

  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h2>Your Daily Routine</h2>

      <button onClick={generatePlan}>
        Generate My Plan
      </button>

      <h3 style={{ marginTop: "20px" }}>{plan}</h3>
    </div>
  );
}

export default Routine;