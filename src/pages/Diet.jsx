import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/diet.css";

function Diet() {

  const dietPlans = [
    {
      category: "Weight Loss",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061",
      meals: [
        "Oats with fruits (Breakfast)",
        "Grilled chicken + salad (Lunch)",
        "Green tea + nuts (Snack)",
        "Soup + veggies (Dinner)"
      ]
    },
    {
      category: "Balanced Diet",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
      meals: [
        "Poha / Upma (Breakfast)",
        "Dal + rice + sabzi (Lunch)",
        "Fruits + nuts (Snack)",
        "Roti + sabzi (Dinner)"
      ]
    },
    {
      category: "Muscle Gain",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd",
      meals: [
        "Eggs + banana shake (Breakfast)",
        "Rice + chicken + dal (Lunch)",
        "Peanut butter sandwich (Snack)",
        "Paneer / chicken + roti (Dinner)"
      ]
    }
  ];

  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <div className="diet-hero">
        <h1>🥗 Healthy Diet Plans</h1>
        <p>Discover balanced meals for a healthier lifestyle</p>
      </div>

      {/* DIET SECTION */}
      <div className="diet-section">
        <h2>Popular Diet Plans</h2>

        <div className="diet-cards">

          {dietPlans.map((plan, index) => (
            <div className="diet-card" key={index}>

              <img src={plan.image} alt={plan.category} />

              <h3>{plan.category}</h3>

              <ul>
                {plan.meals.map((meal, i) => (
                  <li key={i}>{meal}</li>
                ))}
              </ul>

            </div>
          ))}

        </div>
      </div>

      <Footer />
    </>
  );
}

export default Diet;