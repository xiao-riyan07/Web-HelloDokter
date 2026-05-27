import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Badge, message } from "antd";
import { Card, Col, Container, Row } from "react-bootstrap";

import DashboardIcon from "@mui/icons-material/Dashboard";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import MedicationIcon from "@mui/icons-material/Medication";
import LogoutIcon from "@mui/icons-material/Logout";
import NotificationsIcon from "@mui/icons-material/Notifications";
import GroupIcon from "@mui/icons-material/Group";
import PendingActionsIcon from "@mui/icons-material/PendingActions";

import Notification from "../common/Notification";
import AdminUsers from "./AdminUsers";
import AdminDoctors from "./AdminDoctors";
import AdminAppointments from "./AdminAppointments";

import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import AdminProfileRequests from "./AdminProfileRequests";

const AdminHome = () => {
  const [userdata, setUserData] = useState({});
  const [activeMenuItem, setActiveMenuItem] = useState("dashboard");

  const [users, setUsers] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);

  const getUserData = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8001/api/user/getuserdata",
        {},
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        },
      );

      if (res.data.success) {
        setUserData(res.data.data);
        localStorage.setItem("userData", JSON.stringify(res.data.data));
      }
    } catch (error) {
      console.log(error);
    }
  };

  const getUsers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8001/api/admin/getallusers",
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        },
      );

      if (res.data.success) {
        setUsers(res.data.data);
      }
    } catch (error) {
      console.log(error);
      message.error("Gagal mengambil data user");
    }
  };

  const getDoctors = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8001/api/admin/getalldoctors",
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        },
      );

      if (res.data.success) {
        setDoctors(res.data.data);
      }
    } catch (error) {
      console.log(error);
      message.error("Gagal mengambil data dokter");
    }
  };

  const getAppointments = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8001/api/admin/displayallappointments",
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        },
      );

      if (res.data.success) {
        setAppointments(res.data.data);
      }
    } catch (error) {
      console.log(error);
      message.error("Gagal mengambil data booking");
    }
  };

  useEffect(() => {
    getUserData();
    getUsers();
    getDoctors();
    getAppointments();
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userData");
    window.location.href = "/";
  };

  const pendingDoctors = doctors.filter(
    (doctor) => doctor.status === "pending",
  );
  const approvedDoctors = doctors.filter(
    (doctor) => doctor.status === "approved",
  );

  return (
    <div className="main">
      <div className="layout">
        <div className="sidebar">
          <div className="logo">
            <h2>
              MediCare<span>Book</span>
            </h2>
            <p>Doctor Booking System</p>
          </div>

          <div className="menu">
            <div
              className={`menu-items ${
                activeMenuItem === "dashboard" ? "active" : ""
              }`}
              onClick={() => setActiveMenuItem("dashboard")}
            >
              <DashboardIcon className="icon" />
              <Link>Dashboard</Link>
            </div>

            <div
              className={`menu-items ${
                activeMenuItem === "appointments" ? "active" : ""
              }`}
              onClick={() => setActiveMenuItem("appointments")}
            >
              <CalendarMonthIcon className="icon" />
              <Link>Booking</Link>
            </div>

            <div
              className={`menu-items ${
                activeMenuItem === "adminusers" ? "active" : ""
              }`}
              onClick={() => setActiveMenuItem("adminusers")}
            >
              <GroupIcon className="icon" />
              <Link>Users</Link>
            </div>

            <div
              className={`menu-items ${
                activeMenuItem === "admindoctors" ? "active" : ""
              }`}
              onClick={() => setActiveMenuItem("admindoctors")}
            >
              <MedicationIcon className="icon" />
              <Link>Doctors</Link>
            </div>

            <div className="menu-items" onClick={logout}>
              <LogoutIcon className="icon" />
              <Link>Logout</Link>
            </div>

            <div
              className={`menu-items ${
                activeMenuItem === "profileRequests" ? "active" : ""
              }`}
              onClick={() => setActiveMenuItem("profileRequests")}
            >
              <ManageAccountsIcon className="icon" />
              <Link>Profile Requests</Link>
            </div>
          </div>
        </div>

        <div className="content">
          <div className="header">
            <div className="header-content" style={{ cursor: "pointer" }}>
              <Badge
                className={`notify ${
                  activeMenuItem === "notification" ? "active" : ""
                }`}
                onClick={() => setActiveMenuItem("notification")}
                count={
                  userdata?.notification ? userdata.notification.length : 0
                }
              >
                <NotificationsIcon className="icon" />
              </Badge>

              <img
                src={
                  userdata?.profilePhoto?.path
                    ? `http://localhost:8001${userdata.profilePhoto.path}`
                    : "https://via.placeholder.com/42?text=A"
                }
                alt="profile"
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  marginRight: "10px",
                  border: "2px solid #212529",
                }}
              />

              <h3>Hi, {userdata.fullName}</h3>
            </div>
          </div>

          <div className="body">
            {activeMenuItem === "notification" && <Notification />}

            {activeMenuItem === "profileRequests" && <AdminProfileRequests />}

            {activeMenuItem === "dashboard" && (
              <Container fluid>
                <div className="p-4 mb-4 bg-light rounded shadow-sm">
                  <h2 className="fw-bold mb-2">Dashboard Admin</h2>
                  <p className="text-muted mb-0">
                    Kelola user, dokter, approval dokter, dan pantau semua data
                    booking pasien.
                  </p>
                </div>

                <Row>
                  <Col md={3} sm={6} className="mb-3">
                    <Card className="shadow-sm border-0">
                      <Card.Body>
                        <GroupIcon />
                        <h6 className="mt-2">Total User</h6>
                        <h3>{users.length}</h3>
                      </Card.Body>
                    </Card>
                  </Col>

                  <Col md={3} sm={6} className="mb-3">
                    <Card className="shadow-sm border-0">
                      <Card.Body>
                        <MedicationIcon />
                        <h6 className="mt-2">Dokter Approved</h6>
                        <h3>{approvedDoctors.length}</h3>
                      </Card.Body>
                    </Card>
                  </Col>

                  <Col md={3} sm={6} className="mb-3">
                    <Card className="shadow-sm border-0">
                      <Card.Body>
                        <PendingActionsIcon />
                        <h6 className="mt-2">Dokter Pending</h6>
                        <h3>{pendingDoctors.length}</h3>
                      </Card.Body>
                    </Card>
                  </Col>

                  <Col md={3} sm={6} className="mb-3">
                    <Card className="shadow-sm border-0">
                      <Card.Body>
                        <CalendarMonthIcon />
                        <h6 className="mt-2">Total Booking</h6>
                        <h3>{appointments.length}</h3>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>

                <Row className="mt-3">
                  <Col md={6} className="mb-3">
                    <Card className="shadow-sm border-0">
                      <Card.Body>
                        <h5>Ringkasan Sistem</h5>
                        <p className="text-muted mb-1">
                          Semua data dokter pending harus disetujui admin
                          sebelum tampil di dashboard user.
                        </p>
                        <p className="mb-1">
                          Dokter Pending:{" "}
                          <strong>{pendingDoctors.length}</strong>
                        </p>
                        <p className="mb-1">
                          Total Booking: <strong>{appointments.length}</strong>
                        </p>
                      </Card.Body>
                    </Card>
                  </Col>

                  <Col md={6} className="mb-3">
                    <Card className="shadow-sm border-0">
                      <Card.Body>
                        <h5>Aksi Cepat</h5>
                        <div
                          className="p-2 border rounded mb-2"
                          style={{ cursor: "pointer" }}
                          onClick={() => setActiveMenuItem("admindoctors")}
                        >
                          Approve dokter baru
                        </div>
                        <div
                          className="p-2 border rounded mb-2"
                          style={{ cursor: "pointer" }}
                          onClick={() => setActiveMenuItem("appointments")}
                        >
                          Lihat semua booking
                        </div>
                        <div
                          className="p-2 border rounded"
                          style={{ cursor: "pointer" }}
                          onClick={() => setActiveMenuItem("adminusers")}
                        >
                          Kelola user
                        </div>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>
              </Container>
            )}

            {activeMenuItem === "appointments" && <AdminAppointments />}

            {activeMenuItem === "adminusers" && <AdminUsers />}

            {activeMenuItem === "admindoctors" && <AdminDoctors />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminHome;
