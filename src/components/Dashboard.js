import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";
import Modal from "react-modal";
import BackButton from "./BackButton";


function Dashboard() {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setIsModalOpen(false);
    navigate("/");
  };

  return (
    <div className="dashboard-container">
        <BackButton />
      <h1>Welcome to Your Dashboard 💧</h1>
      <p>Manage your daily water intake easily.</p>

      <div className="dashboard-buttons">
        <button onClick={() => navigate("/addintake")}>Add Water Intake</button>
        <button onClick={() => navigate("/viewintake")}>View My Intakes</button>
      </div>

      
      <button className="logout-btn" onClick={() => setIsModalOpen(true)}>
        Logout
      </button>

      <Modal
        isOpen={isModalOpen}
        onRequestClose={() => setIsModalOpen(false)}
        className="logout-modal"
        overlayClassName="logout-overlay"
      >
        <h2>Logout Confirmation</h2>
        <p>Are you sure you want to logout?</p>
        <div className="modal-buttons">
          <button className="confirm-btn" onClick={handleLogout}>
            Yes, Logout
          </button>
          <button className="cancel-btn" onClick={() => setIsModalOpen(false)}>
            Cancel
          </button>
        </div>
      </Modal>
    </div>
  );
}

export default Dashboard;
