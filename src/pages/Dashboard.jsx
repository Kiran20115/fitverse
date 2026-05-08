import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useEffect, useState } from "react";
import "../styles/dashboard.css";

function Dashboard() {

    const [ytVideos, setYtVideos] = useState([]);

  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  // ✅ NOW ARRAY (AI-based)
  const [todayCondition, setTodayCondition] = useState(
    JSON.parse(localStorage.getItem("todayCondition")) || []
  );

  // 🎥 Smart videos data
  const videos = [
    { title: "Full Body Workout", avoid: [] },
    { title: "Leg Workout", avoid: ["leg"] },
    { title: "Back Workout", avoid: ["back"] },
    { title: "Yoga Session", avoid: [] }
  ];

  // ✅ FILTER BASED ON MULTIPLE CONDITIONS
  const filteredVideos = videos.filter(video => {
    return !todayCondition.some(cond => video.avoid.includes(cond));
  });

  // 🔥 Update streak
  useEffect(() => {
    const updateStreak = async () => {
      if (!user) return;

      try {
        const res = await fetch("http://localhost:5000/api/users/update-streak", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ email: user.email })
        });

        const data = await res.json();

        const updatedUser = { ...user, streak: data.streak };
        setUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));

      } catch (error) {
        console.log(error);
      }
    };

    updateStreak();
  }, []);

  useEffect(() => {
  const fetchVideos = async () => {
    if (!user) return;

    let query = user.goal;

    if (todayCondition.includes("back")) {
      query += " no back pain workout";
    }
    if (todayCondition.includes("leg")) {
      query += " upper body workout";
    }
    if (todayCondition.includes("fatigue")) {
      query += " light yoga relaxation";
    }

    try {
      const res = await fetch(
  `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${query}&key=AIzaSyCZEksQbS45DaFlHWUMl6llxhwVcxX_pc8&type=video&maxResults=6`
);

      const data = await res.json();
      setYtVideos(data.items || []);

    } catch (err) {
      console.log(err);
    }
  };

  fetchVideos();
}, [user, todayCondition]);

  // 🎯 Routine logic (UPDATED)
  const getRoutine = () => {
    if (!user) return "Login to see plan";

    let routine = "";

    if (user.goal === "weight loss") {
      routine = "Cardio + Light Diet";
    } else if (user.goal === "muscle gain") {
      routine = "Strength Training";
    } else {
      routine = "Yoga + Meditation";
    }

    // ✅ MULTIPLE CONDITIONS SUPPORT
    if (todayCondition.includes("back")) {
      routine += " (Avoid back exercises)";
    }
    if (todayCondition.includes("leg")) {
      routine += " (Avoid leg exercises)";
    }
    if (todayCondition.includes("fatigue")) {
      routine += " (Keep intensity low)";
    }
    if (todayCondition.includes("stomach")) {
  routine += " (Avoid core/abs exercises)";
}

    return routine;
  };

  return (
    <>
      <Navbar />

      <div className="dashboard">

        <h1>My Dashboard</h1>

        <div className="dashboard-cards">

          <div className="card">
            <h3>👤 Profile</h3>
            <p>{user ? user.name : "Guest"}</p>
            <p>Goal: {user?.goal}</p>
          </div>

          <div className="card">
            <h3>🔥 Streak</h3>
            <p>{user ? user.streak : 0} Days</p>
          </div>

          <div className="card">
            <h3>🧠 Today</h3>
            <p>
              {todayCondition.length > 0
                ? todayCondition.join(", ")
                : "No issues"}
            </p>
          </div>

        </div>

        <div className="routine-box">
          <h2>Your Plan</h2>
          <p>{getRoutine()}</p>
        </div>

        <h2>🎥 Recommended Videos</h2>
<div className="video-list">
  {ytVideos && ytVideos.map((video) => (
    <div className="video-card" key={video.id.videoId}>
      <iframe
        width="100%"
        height="200"
        src={`https://www.youtube.com/embed/${video.id.videoId}`}
        title={video.snippet.title}
        allowFullScreen
      ></iframe>
      <p>{video.snippet.title}</p>
    </div>
  ))}
</div>

      </div>

      <Footer />
    </>
  );
}

export default Dashboard;