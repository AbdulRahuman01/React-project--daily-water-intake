import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./BackButton.css";

function BackButton() {
  const navigate = useNavigate();
  const location = useLocation();

  
  if (location.pathname === "/" || location.pathname === "/welcome") {
    return null;
  }

  return (
    <button className="back-btn" onClick={() => navigate(-1)}>
      ⬅ Back
    </button>
  );
}

export default BackButton;
