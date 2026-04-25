import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getPlanetById } from "../../components/services/dragonBallApi";
import detailsPageHero from "../../assets/images/hero/detailsPageHero.png";
import "./Detail.Page.css";
import "./PlanetDetail.Page.css";

const PlanetDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [planet, setPlanet] = useState(null); 
  useEffect(() => {
    const fetchPlanet = async () => {
      try {
        const data = await getPlanetById(id);
        setPlanet(data);
      } catch (error) {
        console.log("Error fetching planet:", error);
      }
    };

    fetchPlanet();
  }, [id]);

  return (
    <section className="detail-page">

      {/* HERO */}
      <div className="detail-hero">
        <img
          src={detailsPageHero}
          alt="Dragon Ball detail page hero"
          className="detail-hero-image"
        />
      </div>

      <h1 className="detail-page-heading">Planet Details</h1>

     
      {planet && (
        <article className="detail-card">

          {/* IMAGE */}
          <img
            src={planet.image}
            alt={planet.name}
            className="detail-image planet-detail-image"
          />

          {/* INFO */}
          <div className="detail-info">
            <h1>{planet.name}</h1>

            <p className="detail-description">
              {planet.description}
            </p>

            <div className="detail-status-row">
              <span className="status-label">Status:</span>
              <span className="status-value">
                {planet.isDestroyed ? "Destroyed" : "Not Destroyed"}
              </span>
            </div>
          </div>

        </article>
      )}

      {/* BACK BUTTON */}
      <button
        className="detail-back-button"
        onClick={() => navigate("/planets")}
      >
        Back
      </button>
    </section>
  );
};

export default PlanetDetailPage;