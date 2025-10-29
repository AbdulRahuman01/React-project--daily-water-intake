import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Welcome from "./components/Welcome";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import AddIntake from "./components/AddIntake";
import ViewIntake from "./components/ViewIntakes";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/addintake"
          element={
            <ProtectedRoute>
              <AddIntake />
            </ProtectedRoute>
          }
        />
        <Route
          path="/viewintake"
          element={
            <ProtectedRoute>
              <ViewIntake />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
