// components/Card/Card.jsx

const Card = ({ image, title, children, onClick }) => {
  const handleKeyDown = (event) => {
    if (onClick && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      onClick();
    }
  };

  return (
    <article
      className={onClick ? "card clickable-card" : "card"}
      role={onClick ? "link" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={handleKeyDown}
    >
      <div
        className={onClick ? "img-box clickable-img" : "img-box"}
      >
        <img src={image} alt={title} />
      </div>

      <div className="info">
        <h2>{title}</h2>
        {children}
      </div>
    </article>
  );
};

export default Card;
