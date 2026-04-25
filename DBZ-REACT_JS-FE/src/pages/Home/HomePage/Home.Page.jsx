import "./Home.Page.css";
import HomeCard from "../HomeCard/Home.Card";
import heroImg from "../../../assets/images/hero/main-hero-removebg.png";
import charactersImg from "../../../assets/images/characters/characters.jpg";
import planetsImg from "../../../assets/images/characters/planets.png";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <section className="home-container">
      <section className="home-hero">
        <div className="home-hero-frame">
          <img
            src={heroImg}
            alt="Dragon Ball Main Hero"
            className="home-hero-image"
          />
        </div>
      </section>

      <h1 className="home-title">The Dragon Ball API</h1>

      <section className="home-cards-section">
        <HomeCard
          imageClassName="home-card-image--characters"
          image={charactersImg}
          title="Characters"
          description="Explore the strongest warriors in Dragon Ball API."
          actionLabel="View Characters"
          onClick={() => navigate("/characters")}
        />

        <HomeCard
          image={planetsImg}
          title="Planets"
          description="Discover iconic planets from Dragon Ball Universe."
          actionLabel="View Planets"
          onClick={() => navigate("/planets")}
        />
      </section>
    </section>
  );
};

export default HomePage;
