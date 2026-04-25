// components/Characters/Characters.component.jsx

import { useNavigate } from "react-router-dom";
import Card from "../Card/Card.component";
import Hero from "../Hero/Hero.component";
import "./Characters.component.css";

const Characters = ({ characters }) => {
  const navigate = useNavigate();

  return (
    <>
      <Hero />
      <h1 className="characters-heading">Explore Dragon Ball Characters</h1>

      <section className="characters">
        {characters.map((char) => (
          <Card
            key={char.id}
            image={char.image}
            title={char.name}
            onClick={() => navigate(`/characters/${char.id}`)}
          >
            <p className="race">{char.race}</p>

            <p><span>Gender:</span> {char.gender}</p>
            <p><span>Ki:</span> {char.ki}</p>
            <p><span>Max Ki:</span> {char.maxKi}</p>
            <p><span>Affiliation:</span> {char.affiliation}</p>
          </Card>
        ))}
      </section>
    </>
  );
};

export default Characters;
