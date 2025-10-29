import React, { useEffect,useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const validUser = users.find(
      (user) => user.email === email && user.password === password
    );

    if (validUser) {
      localStorage.setItem("loggedInUser", JSON.stringify(validUser));
      setShowModal(true);
    } else {
      setError("Invalid email or password");
    }
  };

  const handleModalConfirm = () => {
    setShowModal(false);
    navigate("/dashboard"); 
  };

//if a user is already logged in, redirect to dashboard
useEffect(() => {
  const loggedInUser = localStorage.getItem("loggedInUser");
  if (loggedInUser) {
    navigate("/dashboard", { replace: true });
  }
}, [navigate]);


  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin} className="login-form">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">Login</button>
      </form>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box">
            <p>Login successful!</p>
            <button onClick={handleModalConfirm}>OK</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Login;
