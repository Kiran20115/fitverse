import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/workout.css";

function Workout() {

  const workouts = [
    {
      category: "Full Body",
      videos: [
        {
          title: "Full Body Workout",
          link: "https://www.youtube.com/embed/UItWltVZZmE"
        },
        {
          title: "No Equipment Workout",
          link: "https://www.youtube.com/embed/ml6cT4AZdqI"
        }
      ]
    },
    {
      category: "Upper Body",
      videos: [
        {
          title: "Upper Body Strength",
          link: "https://www.youtube.com/embed/6kALZikXxLc"
        }
      ]
    },
    {
      category: "Lower Body",
      videos: [
        {
          title: "Leg Workout",
          link: "https://www.youtube.com/embed/2pLT-olgUJs"
        }
      ]
    },
    {
      category: "Cardio",
      videos: [
        {
          title: "Fat Burn Cardio",
          link: "https://www.youtube.com/embed/gC_L9qAHVJ8"
        }
      ]
    }
  ];

  return (
    <>
      <Navbar />

      {/* 🔥 HERO SECTION */}
      <div className="workout-hero">
        <h1>🏋️ Workout & Fitness</h1>
        <p>Boost strength, burn fat, and stay active</p>
      </div>

      {/* 🔥 WORKOUT SECTIONS */}
      <div className="workout-container">

        {workouts.map((section, index) => (
          <div key={index} className="workout-section">

            <h2>{section.category}</h2>

            <div className="video-list">
              {section.videos.map((video, i) => (
                <div className="video-card" key={i}>

                  <iframe
                    width="100%"
                    height="200"
                    src={video.link}
                    title={video.title}
                    allowFullScreen
                  ></iframe>

                  <p>{video.title}</p>

                </div>
              ))}
            </div>

          </div>
        ))}

      </div>

      <Footer />
    </>
  );
}

export default Workout;