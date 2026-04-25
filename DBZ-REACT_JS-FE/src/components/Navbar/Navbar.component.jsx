import "./Navbar.component.css";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "../../assets/logo/dragonball-icon.png";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className="navbar">
      <div className="navbar-content">
        {/* Logo */}
        <img
          src={logo}
          alt="Dragon Ball Logo"
          className="navbar-logo"
          onClick={() => navigate("/")}
        />

        <nav>
          <ul className="navbar-links">
            {/* Internal */}
            <li
              className={location.pathname === "/" ? "active" : ""}
              onClick={() => navigate("/")}
            >
              Home
            </li>

            {/* External */}
            <li>
              <a
                href="https://web.dragonball-api.com/documentation"
                target="_blank"
                rel="noreferrer"
              >
                Docs
              </a>
            </li>

            <li>
              <a
                href="https://web.dragonball-api.com/about"
                target="_blank"
                rel="noreferrer"
              >
                About
              </a>
            </li>

            <li>
              <a
                href="https://web.dragonball-api.com/support"
                target="_blank"
                rel="noreferrer"
                className="support-btn"
              >
                SUPPORT US
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
