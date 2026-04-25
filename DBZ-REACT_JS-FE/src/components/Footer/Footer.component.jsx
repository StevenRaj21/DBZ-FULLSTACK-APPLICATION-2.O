import "./Footer.component.css";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="footer">
      <section className="footer-content">
        <div className="footer-brand">
          <h2>Dragon Ball Universe</h2>
          <p>
            Explore characters, planets, transformations, and legendary stories
            from the Dragon Ball API.
          </p>
        </div>

        <div className="footer-column">
          <h3>Explore</h3>
          <button type="button" onClick={() => navigate("/")}>
            Home
          </button>
          <button type="button" onClick={() => navigate("/characters")}>
            Characters
          </button>
          <button type="button" onClick={() => navigate("/planets")}>
            Planets
          </button>
        </div>

        <div className="footer-column">
          <h3>Resources</h3>
          <a
            href="https://web.dragonball-api.com/documentation"
            target="_blank"
            rel="noreferrer"
          >
            API Docs
          </a>
          <a
            href="https://web.dragonball-api.com/about"
            target="_blank"
            rel="noreferrer"
          >
            About API
          </a>
          <a
            href="https://web.dragonball-api.com/support"
            target="_blank"
            rel="noreferrer"
          >
            Support
          </a>
        </div>
      </section>

      <div className="footer-bottom">
        <p>(c) by Antonio Alvarez 2026</p>
        <p>Powered by the Dragon Ball API</p>
      </div>
    </footer>
  );
};

export default Footer;
