import React from "react";

export const Button: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = (props) => {
  return <button className={`btn ${props.className || ""}`} {...props}>{props.children ?? "Button"}</button>;
};
