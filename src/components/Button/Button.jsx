import React from "react";
import "./Button.css";

const Button = ({ label, onPress, icon: Icon }) => {
  return (
    <button className="button" onClick={onPress}>
      {Icon && <Icon size="16px" />}
      {label}
    </button>
  );
};

export default Button;
