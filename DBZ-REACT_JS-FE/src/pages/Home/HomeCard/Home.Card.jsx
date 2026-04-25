import "./Home.Card.css";
import HomeCardImage from "../HomeCardImage/Home.Card.Image";
import Button from "../../../components/Button/Button.component";

const HomeCard = ({
  image,
  imageClassName = "",
  title,
  description,
  actionLabel,
  onClick,
}) => {
  const handleKeyDown = (event) => {
    if (event.target !== event.currentTarget) {
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onClick();
    }
  };

  return (
    <article
      className="home-card"
      role="link"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={handleKeyDown}
    >
      <HomeCardImage image={image} alt={title} className={imageClassName} />
      <div className="home-card-content">
        <h2>{title}</h2>
        <p>{description}</p>
        <Button
          className="home-card-button"
          onClick={(event) => {
            event.stopPropagation();
            onClick();
          }}
        >
          {actionLabel}
        </Button>
      </div>
    </article>
  );
};

export default HomeCard;
