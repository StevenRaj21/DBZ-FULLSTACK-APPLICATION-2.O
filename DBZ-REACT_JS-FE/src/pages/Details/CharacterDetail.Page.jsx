import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCharacterById } from "../../components/services/dragonBallApi";
import detailsPageHero from "../../assets/images/hero/detailsPageHero.png";
import "./Detail.Page.css";
import "./CharacterDetail.Page.css";

const CharacterDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [character, setCharacter] = useState(null);

  useEffect(() => {
    const fetchCharacter = async () => {
      try {
        const data = await getCharacterById(id);
        setCharacter(data);
      } catch (error) {
        console.log("Error fetching character:", error);
      }
    };

    fetchCharacter();
  }, [id]);

  // Loading
  if (!character) {
    return <p className="detail-status">Loading...</p>;
  }

  return (
    <section className="detail-page">
      <div className="detail-hero">
        <img
          src={detailsPageHero}
          alt="Dragon Ball detail page hero"
          className="detail-hero-image"
        />
      </div>

      <h1 className="detail-page-heading">Character Details</h1>

      <article className="detail-card">
        {/* IMAGE */}
        <div className="detail-image character-detail-image-box">
          <img
            src={character.image}
            alt={character.name}
            className="character-detail-image"
          />
        </div>

        {/* INFO */}
        <div className="detail-info">
          <h1>{character.name}</h1>

          <p className="detail-description">{character.description}</p>

          <div className="detail-grid">
            <p>
              <span>Race</span>
              {character.race}
            </p>

            <p>
              <span>Gender</span>
              {character.gender}
            </p>

            <p>
              <span>Ki</span>
              {character.ki}
            </p>

            <p>
              <span>Max Ki</span>
              {character.maxKi}
            </p>

            <p>
              <span>Affiliation</span>
              {character.affiliation}
            </p>
          </div>
        </div>
      </article>

      {/* BACK BUTTON */}
      <button
        className="detail-back-button"
        onClick={() => navigate("/characters")}
      >
        Back
      </button>
    </section>
  );
};

export default CharacterDetailPage;
