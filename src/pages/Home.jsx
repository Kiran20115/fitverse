import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import Feedback from "../components/FeedbackForm";
import Footer from "../components/Footer";
import Chatbot from "../components/Chatbot";
import { useEffect, useState } from "react";


function Home() {

  // ✅ use state instead of direct variable
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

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

        // ✅ update both state + localStorage
        setUser(updatedUser);
        localStorage.setItem("user", JSON.stringify(updatedUser));

      } catch (error) {
        console.log(error);
      }
    };

    updateStreak();
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <Chatbot />
      <Feedback />
      <Footer />
    </>
  );
}

export default Home;