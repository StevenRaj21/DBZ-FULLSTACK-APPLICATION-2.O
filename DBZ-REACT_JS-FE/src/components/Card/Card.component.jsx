const Card = ({ image, title, children, onClick }) => {
  return (
    <div
      className={`card ${onClick ? "clickable-card" : ""}`}
      onClick={onClick}
    >
      <div className="img-box">
        <img src={image} alt={title} />
      </div>

      <div className="info">
        <h2>{title}</h2>
        {children}
      </div>
    </div>
  );
};

export default Card;