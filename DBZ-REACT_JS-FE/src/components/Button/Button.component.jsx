import "./Button.component.css";

const Button = ({ children, className = "", onClick, type = "button" }) => {
  return (
    <button
      className={`app-button ${className}`}
      type={type}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;