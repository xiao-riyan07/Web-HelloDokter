import React, { useEffect, useState } from "react";
import axios from "axios";
import { Badge, message } from "antd";
import { Button, Container, Table, Card, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import LogoutIcon from "@mui/icons-material/Logout";
import NotificationsIcon from "@mui/icons-material/Notifications";
import DashboardIcon from "@mui/icons-material/Dashboard";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import PendingActionsIcon from "@mui/icons-material/PendingActions";

import Notification from "../common/Notification";

import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import ProfileSettings from "../common/ProfileSettings";

const DoctorHome = () => {
  const [userdata, setUserData] = useState({});
  const [appointments, setAppointments] = useState([]);
  const [activeMenuItem, setActiveMenuItem] = useState("dashboard");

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

  const getAppointments = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8001/api/doctor/getdoctorappointments",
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
      message.error("Gagal mengambil booking dokter");
    }
  };

  const handleStatus = async (appointmentId, status) => {
    try {
      const res = await axios.post(
        "http://localhost:8001/api/doctor/handlestatus",
        {
          appointmentId,
          status,
        },
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        },
      );

      if (res.data.success) {
        message.success(res.data.message);
        getAppointments();
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      message.error("Gagal update status booking");
    }
  };

  useEffect(() => {
    getUserData();
    getAppointments();
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userData");
    window.location.href = "/";
  };

  const statusBadge = (status) => {
    if (status === "confirmed") {
      return <span className="badge bg-success">Diterima</span>;
    }

    if (status === "cancelled") {
      return <span className="badge bg-danger">Ditolak</span>;
    }

    return <span className="badge bg-warning text-dark">Pending</span>;
  };

  const totalBooking = appointments.length;
  const pendingBooking = appointments.filter(
    (item) => item.status === "pending",
  ).length;
  const confirmedBooking = appointments.filter(
    (item) => item.status === "confirmed",
  ).length;
  const cancelledBooking = appointments.filter(
    (item) => item.status === "cancelled",
  ).length;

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
              <Link>Booking Masuk</Link>
            </div>

            <div className="menu-items" onClick={logout}>
              <LogoutIcon className="icon" />
              <Link>Logout</Link>
            </div>

            <div
              className={`menu-items ${activeMenuItem === "profile" ? "active" : ""}`}
              onClick={() => setActiveMenuItem("profile")}
            >
              <ManageAccountsIcon className="icon" />
              <Link>Profil</Link>
            </div>
          </div>
        </div>

        <div className="content">
          <div className="header">
            <div className="header-content">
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
                    : "https://via.placeholder.com/42?text=Dr"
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

              <h3>Dr. {userdata.fullName}</h3>
            </div>
          </div>

          <div className="body">
            {activeMenuItem === "notification" && <Notification />}

            {activeMenuItem === "profile" && <ProfileSettings />}

            {activeMenuItem === "dashboard" && (
              <Container fluid>
                <div className="p-4 mb-4 bg-light rounded shadow-sm">
                  <h2 className="fw-bold mb-2">Dashboard Dokter</h2>
                  <p className="text-muted mb-0">
                    Kelola booking pasien, terima atau tolak appointment, dan
                    pantau status layanan kamu.
                  </p>
                </div>

                <Row>
                  <Col md={3} sm={6} className="mb-3">
                    <Card className="shadow-sm border-0">
                      <Card.Body>
                        <DashboardIcon />
                        <h6 className="mt-2">Total Booking</h6>
                        <h3>{totalBooking}</h3>
                      </Card.Body>
                    </Card>
                  </Col>

                  <Col md={3} sm={6} className="mb-3">
                    <Card className="shadow-sm border-0">
                      <Card.Body>
                        <PendingActionsIcon />
                        <h6 className="mt-2">Pending</h6>
                        <h3>{pendingBooking}</h3>
                      </Card.Body>
                    </Card>
                  </Col>

                  <Col md={3} sm={6} className="mb-3">
                    <Card className="shadow-sm border-0">
                      <Card.Body>
                        <CheckCircleIcon />
                        <h6 className="mt-2">Diterima</h6>
                        <h3>{confirmedBooking}</h3>
                      </Card.Body>
                    </Card>
                  </Col>

                  <Col md={3} sm={6} className="mb-3">
                    <Card className="shadow-sm border-0">
                      <Card.Body>
                        <CancelIcon />
                        <h6 className="mt-2">Ditolak</h6>
                        <h3>{cancelledBooking}</h3>
                      </Card.Body>
                    </Card>
                  </Col>
                </Row>

                <Card className="shadow-sm border-0 mt-3">
                  <Card.Body>
                    <h5 className="mb-3">Booking Terbaru</h5>

                    <Table striped bordered hover responsive>
                      <thead>
                        <tr>
                          <th>No</th>
                          <th>Pasien</th>
                          <th>Tanggal</th>
                          <th>Status</th>
                        </tr>
                      </thead>

                      <tbody>
                        {appointments.slice(0, 5).map((item, index) => (
                          <tr key={item._id}>
                            <td>{index + 1}</td>
                            <td>{item.userInfo?.fullName || "-"}</td>
                            <td>{item.date}</td>
                            <td>{statusBadge(item.status)}</td>
                          </tr>
                        ))}

                        {appointments.length === 0 && (
                          <tr>
                            <td colSpan="4" className="text-center">
                              Belum ada booking
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </Table>
                  </Card.Body>
                </Card>
              </Container>
            )}

            {activeMenuItem === "appointments" && (
              <Container fluid>
                <div className="p-4 mb-4 bg-light rounded shadow-sm">
                  <h2 className="fw-bold mb-2">Booking Masuk</h2>
                  <p className="text-muted mb-0">
                    Daftar pasien yang melakukan booking konsultasi dengan kamu.
                  </p>
                </div>

                <Table striped bordered hover responsive>
                  <thead>
                    <tr>
                      <th>No</th>
                      <th>Pasien</th>
                      <th>No HP</th>
                      <th>Tanggal</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>

                  <tbody>
                    {appointments.length > 0 ? (
                      appointments.map((item, index) => (
                        <tr key={item._id}>
                          <td>{index + 1}</td>
                          <td>{item.userInfo?.fullName || "-"}</td>
                          <td>{item.userInfo?.phone || "-"}</td>
                          <td>{item.date}</td>
                          <td>{statusBadge(item.status)}</td>
                          <td>
                            {item.status === "pending" ? (
                              <>
                                <Button
                                  size="sm"
                                  variant="success"
                                  className="mx-1"
                                  onClick={() =>
                                    handleStatus(item._id, "confirmed")
                                  }
                                >
                                  Terima
                                </Button>

                                <Button
                                  size="sm"
                                  variant="danger"
                                  className="mx-1"
                                  onClick={() =>
                                    handleStatus(item._id, "cancelled")
                                  }
                                >
                                  Tolak
                                </Button>
                              </>
                            ) : (
                              "Sudah diproses"
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="text-center">
                          Belum ada booking
                        </td>
                      </tr>
                    )}
                  </tbody>
                </Table>
              </Container>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorHome;
