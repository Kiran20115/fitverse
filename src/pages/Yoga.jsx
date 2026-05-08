import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/yoga.css";

function Yoga() {

  const yogaData = [
    {
      title: "Morning Yoga Flow",
      desc: "Start your day with energy and positivity.",
      video: "v7AYKMP6rOE",
      img: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b"
    },
    {
      title: "Yoga for Stress Relief",
      desc: "Relax your mind and reduce anxiety.",
      video: "hJbRpHZr_d0",
      img: "https://images.unsplash.com/photo-1506126613408-eca07ce68773"
    },
    {
      title: "Beginner Yoga",
      desc: "Perfect for beginners to build flexibility.",
      video: "4pKly2JojMw",
      img: "https://images.unsplash.com/photo-1510894347713-fc3ed6fdf539"
    },
    {
      title: "Yoga for Back Pain",
      desc: "Gentle yoga to relieve back discomfort.",
      video: "X3-gKPNyrTA",
      img: "https://images.unsplash.com/photo-1552196563-55cd4e45efb3"
    }
  ];

  return (
    <>
      <Navbar />

      {/* 🔥 HERO SECTION */}
      <div className="yoga-hero">
        <h1>🧘 Yoga & Mindfulness</h1>
        <p>Relax your body and calm your mind with guided yoga sessions</p>
      </div>

      {/* 🔥 VIDEO SECTION */}
      <div className="yoga-page">

        <h2>Popular Yoga Sessions</h2>

        <div className="yoga-container">
          {yogaData.map((yoga, index) => (
            <div className="yoga-card" key={index}>

              {/* 🎥 Video */}
              <iframe
                width="100%"
                height="200"
                src={`https://www.youtube.com/embed/${yoga.video}`}
                title={yoga.title}
                allowFullScreen
              ></iframe>

              {/* 📝 Info */}
              <h3>{yoga.title}</h3>
              <p>{yoga.desc}</p>

            </div>
          ))}
        </div>

      </div>

      <Footer />
    </>
  );
}

export default Yoga;