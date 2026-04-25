import "./Home.Card.Image.css";

const HomeCardImage = ({ image, alt, className = "" }) => {
  return (
    <img
      src={image}
      alt={alt}
      className={`home-card-image ${className}`.trim()}
    />
  );
};

export default HomeCardImage;
