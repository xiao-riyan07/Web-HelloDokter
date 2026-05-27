import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import "./App.css";

import Home from "./components/common/Home";
import Login from "./components/common/Login";
import Register from "./components/common/Register";
import RegisterDoctor from "./components/common/RegisterDoctor";

import UserHome from "./components/user/UserHome";
import UserAppointments from "./components/user/UserAppointments";

import AdminHome from "./components/admin/AdminHome";
import DoctorHome from "./components/doctor/DoctorHome";
import BookDoctor from "./components/user/BookDoctor";

const App = () => {
  const token = localStorage.getItem("token");
  const userData = JSON.parse(localStorage.getItem("userData") || "null");

  const ProtectedRoute = ({ children, role }) => {
    if (!token || !userData) {
      return <Navigate to="/login" replace />;
    }

    if (role && userData.role !== role) {
      if (userData.role === "admin")
        return <Navigate to="/adminhome" replace />;
      if (userData.role === "doctor")
        return <Navigate to="/doctorhome" replace />;
      return <Navigate to="/userhome" replace />;
    }

    return children;
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/register-doctor" element={<RegisterDoctor />} />

        <Route
          path="/userhome"
          element={
            <ProtectedRoute role="user">
              <UserHome />
            </ProtectedRoute>
          }
        />

        <Route
          path="/userhome/userappointments/:doctorId"
          element={
            <ProtectedRoute role="user">
              <UserAppointments />
            </ProtectedRoute>
          }
        />

        <Route
          path="/doctorhome"
          element={
            <ProtectedRoute role="doctor">
              <DoctorHome />
            </ProtectedRoute>
          }
        />

        <Route
          path="/adminhome"
          element={
            <ProtectedRoute role="admin">
              <AdminHome />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />

        <Route
          path="/book-doctor/:doctorId"
          element={
            <ProtectedRoute role="user">
              <BookDoctor />
            </ProtectedRoute>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
