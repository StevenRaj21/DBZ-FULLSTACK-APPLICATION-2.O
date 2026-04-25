// components/Planets/Planets.component.jsx

import { useNavigate } from "react-router-dom";
import Card from "../Card/Card.component";
import Hero from "../Hero/Hero.component";
import "../Characters/Characters.component.css"; // reuse styles
import "./Planets.component.css";

const Planets = ({ planets }) => {
  const navigate = useNavigate();

  return (
    <>
      <Hero />
      <h1 className="characters-heading planets-heading">Explore Dragon Ball Planets</h1>

      <section className="characters planets-list">
        {planets.map((planet) => (
          <Card
            key={planet.id}
            image={planet.image}
            title={planet.name}
            onClick={() => navigate(`/planets/${planet.id}`)}
          >
            <p>{planet.description}</p>
          </Card>
        ))}
      </section>
    </>
  );
};

export default Planets;
