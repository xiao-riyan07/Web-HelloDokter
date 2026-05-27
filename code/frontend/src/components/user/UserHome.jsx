import React, { useEffect, useState } from "react";
import axios from "axios";
import { Badge, Input, Select, message } from "antd";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";

import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import LogoutIcon from "@mui/icons-material/Logout";
import NotificationsIcon from "@mui/icons-material/Notifications";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";

import Notification from "../common/Notification";
import UserAppointments from "./UserAppointments";
import DoctorList from "./DoctorList";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import ProfileSettings from "../common/ProfileSettings";

const UserHome = () => {
  const [doctors, setDoctors] = useState([]);
  const [userdata, setUserData] = useState({});
  const [activeMenuItem, setActiveMenuItem] = useState("doctors");
  const [search, setSearch] = useState("");
  const [specialization, setSpecialization] = useState("all");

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

  const getDoctorData = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8001/api/user/getalldoctorsu",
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

  useEffect(() => {
    getUserData();
    getDoctorData();
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userData");
    window.location.href = "/";
  };

  const specializations = [
    "all",
    ...new Set(doctors.map((doctor) => doctor.specialization).filter(Boolean)),
  ];

  const filteredDoctors = doctors.filter((doctor) => {
    const matchSearch =
      doctor.fullName?.toLowerCase().includes(search.toLowerCase()) ||
      doctor.specialization?.toLowerCase().includes(search.toLowerCase());

    const matchSpecialization =
      specialization === "all" || doctor.specialization === specialization;

    return matchSearch && matchSpecialization;
  });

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
                activeMenuItem === "doctors" ? "active" : ""
              }`}
              onClick={() => setActiveMenuItem("doctors")}
            >
              <LocalHospitalIcon className="icon" />
              <Link>Dokter</Link>
            </div>

            <div
              className={`menu-items ${
                activeMenuItem === "appointments" ? "active" : ""
              }`}
              onClick={() => setActiveMenuItem("appointments")}
            >
              <CalendarMonthIcon className="icon" />
              <Link>Status Booking</Link>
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
                    : "https://via.placeholder.com/42?text=U"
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

            {activeMenuItem === "appointments" && <UserAppointments />}

            {activeMenuItem === "profile" && <ProfileSettings />}

            {activeMenuItem === "doctors" && (
              <Container fluid>
                <div className="p-4 mb-4 bg-light rounded shadow-sm">
                  <h2 className="fw-bold mb-2">Cari Dokter Terbaik</h2>
                  <p className="text-muted mb-4">
                    Pilih dokter berdasarkan nama atau spesialis, lalu lakukan
                    booking jadwal konsultasi.
                  </p>

                  <Row>
                    <Col md={8} className="mb-2">
                      <Input
                        size="large"
                        placeholder="Cari nama dokter atau spesialis..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                      />
                    </Col>

                    <Col md={4} className="mb-2">
                      <Select
                        size="large"
                        style={{ width: "100%" }}
                        value={specialization}
                        onChange={(value) => setSpecialization(value)}
                        options={specializations.map((item) => ({
                          value: item,
                          label: item === "all" ? "Semua Spesialis" : item,
                        }))}
                      />
                    </Col>
                  </Row>
                </div>

                <Row>
                  {filteredDoctors.length > 0 ? (
                    filteredDoctors.map((doctor) => (
                      <Col md={4} sm={6} xs={12} key={doctor._id}>
                        <DoctorList doctor={doctor} userdata={userdata} />
                      </Col>
                    ))
                  ) : (
                    <h5 className="text-center mt-4">Dokter tidak ditemukan</h5>
                  )}
                </Row>
              </Container>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserHome;
