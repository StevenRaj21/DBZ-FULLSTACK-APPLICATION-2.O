import "./Home.Card.css";

const HomeCard = ({ image, title, description, actionLabel, onClick }) => {
  return (
    <div className="home-card" onClick={onClick}>
      
      <img src={image} alt={title} className="home-card-image" />

      <div className="home-card-content">
        <h2>{title}</h2>
        <p>{description}</p>

        <button
          className="home-card-button"
          onClick={onClick}
        >
          {actionLabel}
        </button>
      </div>

    </div>
  );
};

export default HomeCard;