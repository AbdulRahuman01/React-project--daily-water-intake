import React, { useState } from "react";
import "./AddIntake.css";
import BackButton from "./BackButton";
import { useNavigate } from "react-router-dom";
function AddIntake() {
  const [quantity, setQuantity] = useState("");
  const [modal, setModal] = useState({ show: false, message: "", type: "" });
  const navigate = useNavigate();

  const handleAddIntake = (e) => {
    e.preventDefault();
    const today = new Date().toISOString().split("T")[0]; 

    const storedData = JSON.parse(localStorage.getItem("intakes")) || [];
    const user = JSON.parse(localStorage.getItem("loggedInUser"));

    const alreadyAdded = storedData.find(
      (entry) => entry.date === today && entry.user === user.email
    );

    if (alreadyAdded) {
      showModal("You have already added today's intake!", "error");
      return;
    }

    const newEntry = {
      user: user.email,
      quantity,
      date: today,
      time: new Date().toLocaleTimeString(),
    };

    storedData.push(newEntry);
    localStorage.setItem("intakes", JSON.stringify(storedData));

    showModal("Water intake added successfully!", "success");
    setQuantity("");
  };

  const showModal = (message, type) => {
    setModal({ show: true, message, type });
    setTimeout(() => setModal({ show: false, message: "", type: "" }), 2000);
  };

  return (
    <div className="add-container">
        <BackButton />
      <h2>Add Today's Water Intake 💧</h2>

      <form onSubmit={handleAddIntake} className="intake-form">
        <input
          type="number"
          placeholder="Enter quantity (ml)"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          required
        />
        <button type="submit">Add Intake</button>
      </form>

      <button className="view-btn" onClick={() => navigate("/viewintake")}>
        View My Intakes 
      </button>

      {modal.show && (
        <div className={`modal ${modal.type}`}>
          <div className="modal-content">
            <p>{modal.message}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default AddIntake;
