import "./Button.component.css";

const Button = ({ children, className = "", onClick, type = "button" }) => {
  return (
    <button className={`app-button ${className}`.trim()} type={type} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;
