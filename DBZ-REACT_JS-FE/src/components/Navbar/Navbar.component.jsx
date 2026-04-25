import "./Navbar.component.css";
import { useLocation, useNavigate } from "react-router-dom";
import logo from "../../assets/logo/dragonball-icon.png";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className="navbar">
      <section className="navbar-content">
        <button
          type="button"
          className="navbar-logo-btn"
          aria-label="Go to home"
          onClick={() => navigate("/")}
        >
          <img src={logo} alt="Dragon Ball API Logo" className="navbar-logo" />
        </button>

        <nav>
          <ul className="navbar-links">
            <li>
              <button
                type="button"
                className={
                  location.pathname === "/" ? "nav-link active" : "nav-link"
                }
                onClick={() => navigate("/")}
              >
                Home
              </button>
            </li>
            <li>
              <a
                href="https://web.dragonball-api.com/documentation"
                className="nav-external-link"
              >
                Docs
              </a>
            </li>
            <li>
              <a
                href="https://web.dragonball-api.com/about"
                className="nav-external-link"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="https://web.dragonball-api.com/support"
                className="support-btn"
              >
                SUPPORT US
              </a>
            </li>
          </ul>
        </nav>
      </section>
    </header>
  );
};

export default Navbar;
