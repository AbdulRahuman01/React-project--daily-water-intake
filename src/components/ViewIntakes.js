import React, { useEffect, useState } from "react";
import "./ViewIntakes.css";
import BackButton from "./BackButton";

function ViewIntakes() {
    const [intakes, setIntakes] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [editingIndex, setEditingIndex] = useState(null);
    const [editedQuantity, setEditedQuantity] = useState("");

    const [showModal, setShowModal] = useState(false);
    const [modalType, setModalType] = useState("");
    const [modalMessage, setModalMessage] = useState("");
    const [deleteIndex, setDeleteIndex] = useState(null);

    const [date1, setDate1] = useState("");
    const [date2, setDate2] = useState("");
    const [difference, setDifference] = useState(null);

    const itemsPerPage = 1;


    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("loggedInUser"));
        const allIntakes = JSON.parse(localStorage.getItem("intakes")) || [];
        const userIntakes = allIntakes.filter((i) => i.user === user.email);
        setIntakes(userIntakes);
    }, []);


    const confirmDelete = (index) => {
        setDeleteIndex(index);
        setModalType("delete");
        setModalMessage("Are you sure you want to delete this entry?");
        setShowModal(true);
    };

    const handleDelete = () => {
        const index = deleteIndex;
        const user = JSON.parse(localStorage.getItem("loggedInUser"));
        const allIntakes = JSON.parse(localStorage.getItem("intakes")) || [];
        const filtered = allIntakes.filter(
            (entry) =>
                !(
                    entry.user === user.email &&
                    entry.date === intakes[index].date &&
                    entry.time === intakes[index].time
                )
        );

        localStorage.setItem("intakes", JSON.stringify(filtered));
        setIntakes(filtered.filter((i) => i.user === user.email));
        setShowModal(false);
    };


    const handleCompare = () => {
        if (!date1 || !date2) {
            setModalType("message");
            setModalMessage("Please select both dates!");
            setShowModal(true);
            return;
        }

        const intake1 = intakes.find((i) => i.date === date1);
        const intake2 = intakes.find((i) => i.date === date2);

        if (!intake1 || !intake2) {
            setModalType("message");
            setModalMessage("Entries not found for one or both dates.");
            setShowModal(true);
            return;
        }

        const diff = intake2.quantity - intake1.quantity;
        setDifference(diff);
    };

   
    const startEdit = (index, quantity) => {
        setEditingIndex(index);        
        setEditedQuantity(quantity);   
    };


    const saveEdit = (index) => {
        const user = JSON.parse(localStorage.getItem("loggedInUser"));
        const allIntakes = JSON.parse(localStorage.getItem("intakes")) || [];

        const userIntakes = allIntakes.filter((entry) => entry.user === user.email);
        userIntakes[index].quantity = editedQuantity;
        const others = allIntakes.filter((entry) => entry.user !== user.email);
        const finalData = [...others, ...userIntakes];

        localStorage.setItem("intakes", JSON.stringify(finalData));

        setIntakes(userIntakes);

        setEditingIndex(null);
        setEditedQuantity("");
    };



const reversedIntakes = [...intakes].reverse();
const totalPages = Math.ceil(reversedIntakes.length / itemsPerPage);
const start = (currentPage - 1) * itemsPerPage;
const currentItems = reversedIntakes.slice(start, start + itemsPerPage);


    return (
        <div className="view-container">
            <BackButton />
            <h2>My Daily Water Intakes 💧</h2>

            {currentItems.length === 0 ? (
                <p>No intakes found!</p>
            ) : (
                <ul>
                    {currentItems.map((intake, index) => (
                        <li key={index} className="intake-item">
                            <div>
                                <strong>Date:</strong> {intake.date} |{" "}
                                <strong>Time:</strong> {intake.time}
                            </div>

                            {editingIndex === start + index ? (
                                <>
                                    <input
                                        type="number"
                                        value={editedQuantity}
                                        onChange={(e) => setEditedQuantity(e.target.value)}
                                    />
                                    <button onClick={() => saveEdit(start + index)}>Save</button>
                                </>
                            ) : (
                                <div>
                                    <strong>Quantity:</strong> {intake.quantity} ml
                                    <button
                                        onClick={() => startEdit(start + index, intake.quantity)}
                                    >
                                        Edit
                                    </button>
                                    <button onClick={() => confirmDelete(start + index)}>
                                        Delete
                                    </button>
                                </div>
                            )}
                        </li>
                    ))}
                </ul>
            )}


            <div className="compare-section">
                <h3>Compare Water Intake Between Two Dates </h3>
                <input type="date" value={date1} onChange={(e) => setDate1(e.target.value)} />
                <input type="date" value={date2} onChange={(e) => setDate2(e.target.value)} />
                <button onClick={handleCompare}>Compare</button>

                {difference !== null && (
                    <p>
                        Difference: <strong>{Math.abs(difference)} ml</strong> —{" "}
                        {difference > 0 ? "Increase" : difference < 0 ? "Decrease" : "Same intake"}
                    </p>
                )}
            </div>


            {totalPages > 1 && (
                <div className="pagination">
                    <button
                        disabled={currentPage === 1}
                        onClick={() => setCurrentPage(currentPage - 1)}
                    >
                        Prev
                    </button>
                    <span>
                        Page {currentPage} of {totalPages}
                    </span>
                    <button
                        disabled={currentPage === totalPages}
                        onClick={() => setCurrentPage(currentPage + 1)}
                    >
                        Next
                    </button>
                </div>
            )}


            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-box">
                        <h3>{modalMessage}</h3>
                        <div className="modal-actions">
                            {modalType === "delete" ? (
                                <>
                                    <button onClick={handleDelete} className="confirm-btn">
                                        Yes, Delete
                                    </button>
                                    <button
                                        onClick={() => setShowModal(false)}
                                        className="cancel-btn"
                                    >
                                        Cancel
                                    </button>
                                </>
                            ) : (
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="confirm-btn"
                                >
                                    OK
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ViewIntakes;
