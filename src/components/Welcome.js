import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Welcome.css";

function Welcome() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (loggedUser) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleGoToDashboard = () => {
    navigate("/dashboard");
  };

  return (
    <div className="welcome-container">
      <h1>💧 Daily Water Intake Tracker</h1>
      <p>Stay hydrated, stay healthy!</p>

      {!isLoggedIn ? (
        <div className="welcome-buttons">
          <button onClick={() => navigate("/login")}>Login</button>
          <button onClick={() => navigate("/signup")}>Signup</button>
        </div>
      ) : (
        <div className="welcome-buttons">
          <button onClick={handleGoToDashboard}>Go to Dashboard</button>
        </div>
      )}
    </div>
  );
}

export default Welcome;
