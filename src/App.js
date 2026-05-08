import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Yoga from "./pages/Yoga";
import Workout from "./pages/Workout";
import Diet from "./pages/Diet";
import Dashboard from "./pages/Dashboard";
import Feedback from "./pages/Feedback";
import Auth from "./pages/Auth";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/yoga" element={<Yoga />} />
        <Route path="/workout" element={<Workout />} />
        <Route path="/diet" element={<Diet />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/" element={<Auth />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/feedback" element={<Feedback />} />
      </Routes>
    </Router>
  );
}

export default App;