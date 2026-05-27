import React, { useState } from "react";
import axios from "axios";
import { message } from "antd";
import { Link, useNavigate } from "react-router-dom";
import {
  Button,
  Card,
  Col,
  Container,
  Form,
  Nav,
  Navbar,
  Row,
} from "react-bootstrap";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";

const RegisterDoctor = () => {
  const navigate = useNavigate();

  const [doctor, setDoctor] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
    specialization: "",
    experience: "",
    fees: "",
    address: "",
    timings: "",
    startTime: "",
    endTime: "",
    profilePhoto: null,
  });

  const [preview, setPreview] = useState("");

  const handleChange = (e) => {
    setDoctor({
      ...doctor,
      [e.target.name]: e.target.value,
    });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];

    setDoctor({
      ...doctor,
      profilePhoto: file,
    });

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleStartTime = (e) => {
    const startTime = e.target.value;

    setDoctor({
      ...doctor,
      startTime,
      timings: `${startTime} - ${doctor.endTime}`,
    });
  };

  const handleEndTime = (e) => {
    const endTime = e.target.value;

    setDoctor({
      ...doctor,
      endTime,
      timings: `${doctor.startTime} - ${endTime}`,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("fullName", doctor.fullName);
      formData.append("email", doctor.email);
      formData.append("password", doctor.password);
      formData.append("phone", doctor.phone);
      formData.append("specialization", doctor.specialization);
      formData.append("experience", doctor.experience);
      formData.append("fees", doctor.fees);
      formData.append("address", doctor.address);
      formData.append("timings", doctor.timings);
      formData.append("role", "doctor");

      if (doctor.profilePhoto) {
        formData.append("profilePhoto", doctor.profilePhoto);
      }

      const res = await axios.post(
        "http://localhost:8001/api/user/register",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      if (res.data.success) {
        message.success(
          "Pendaftaran dokter berhasil. Silakan login dan tunggu approval admin.",
        );
        navigate("/login");
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      message.error("Pendaftaran dokter gagal");
    }
  };

  return (
    <>
      <Navbar expand="lg" className="bg-white shadow-sm py-3">
        <Container>
          <Navbar.Brand as={Link} to="/" className="fw-bold fs-3">
            MediCareBook
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="navbar-nav" />

          <Navbar.Collapse id="navbar-nav">
            <Nav className="ms-auto align-items-center">
              <Nav.Link as={Link} to="/">
                Home
              </Nav.Link>
              <Nav.Link as={Link} to="/login">
                Login
              </Nav.Link>
              <Nav.Link as={Link} to="/register">
                Daftar User
              </Nav.Link>
              <Button
                as={Link}
                to="/register-doctor"
                variant="dark"
                className="ms-lg-3"
              >
                Daftar Dokter
              </Button>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <section className="py-5 bg-light min-vh-100">
        <Container>
          <Row className="justify-content-center">
            <Col lg={8} md={10}>
              <Card
                className="border-0 shadow-lg"
                style={{ borderRadius: "24px" }}
              >
                <Card.Body className="p-5">
                  <div className="text-center mb-4">
                    <div
                      className="d-inline-flex align-items-center justify-content-center bg-dark text-white mb-3"
                      style={{
                        width: "64px",
                        height: "64px",
                        borderRadius: "50%",
                      }}
                    >
                      <LocalHospitalIcon />
                    </div>

                    <h2 className="fw-bold mb-1">Daftar Sebagai Dokter</h2>
                    <p className="text-muted mb-0">
                      Data dokter akan masuk ke dashboard admin untuk approval.
                    </p>
                  </div>

                  <Form onSubmit={handleSubmit}>
                    <div className="text-center mb-4">
                      <img
                        src={
                          preview || "https://via.placeholder.com/130?text=Foto"
                        }
                        alt="Preview Dokter"
                        style={{
                          width: "130px",
                          height: "130px",
                          borderRadius: "50%",
                          objectFit: "cover",
                          border: "3px solid #212529",
                        }}
                      />
                    </div>

                    <Form.Group className="mb-4">
                      <Form.Label>Foto Profil Dokter</Form.Label>
                      <Form.Control
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoChange}
                        required
                      />
                    </Form.Group>

                    <Row>
                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Nama Dokter</Form.Label>
                          <Form.Control
                            name="fullName"
                            type="text"
                            placeholder="Contoh: Budi Santoso"
                            value={doctor.fullName}
                            onChange={handleChange}
                            required
                          />
                        </Form.Group>
                      </Col>

                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Email</Form.Label>
                          <Form.Control
                            name="email"
                            type="email"
                            placeholder="Masukkan email"
                            value={doctor.email}
                            onChange={handleChange}
                            required
                          />
                        </Form.Group>
                      </Col>

                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Password</Form.Label>
                          <Form.Control
                            name="password"
                            type="password"
                            placeholder="Masukkan password"
                            value={doctor.password}
                            onChange={handleChange}
                            required
                          />
                        </Form.Group>
                      </Col>

                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>No HP</Form.Label>
                          <Form.Control
                            name="phone"
                            type="text"
                            placeholder="Masukkan nomor HP"
                            value={doctor.phone}
                            onChange={handleChange}
                            required
                          />
                        </Form.Group>
                      </Col>

                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Spesialis</Form.Label>
                          <Form.Control
                            name="specialization"
                            type="text"
                            placeholder="Contoh: Dokter Umum / Gigi / Anak"
                            value={doctor.specialization}
                            onChange={handleChange}
                            required
                          />
                        </Form.Group>
                      </Col>

                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Pengalaman</Form.Label>
                          <Form.Control
                            name="experience"
                            type="text"
                            placeholder="Contoh: 5 Tahun"
                            value={doctor.experience}
                            onChange={handleChange}
                            required
                          />
                        </Form.Group>
                      </Col>

                      <Col md={6}>
                        <Form.Group className="mb-3">
                          <Form.Label>Biaya Konsultasi</Form.Label>
                          <Form.Control
                            name="fees"
                            type="number"
                            placeholder="Contoh: 50000"
                            value={doctor.fees}
                            onChange={handleChange}
                            required
                          />
                        </Form.Group>
                      </Col>

                      <Col md={3}>
                        <Form.Group className="mb-3">
                          <Form.Label>Jam Mulai</Form.Label>
                          <Form.Control
                            type="time"
                            value={doctor.startTime}
                            onChange={handleStartTime}
                            required
                          />
                        </Form.Group>
                      </Col>

                      <Col md={3}>
                        <Form.Group className="mb-3">
                          <Form.Label>Jam Selesai</Form.Label>
                          <Form.Control
                            type="time"
                            value={doctor.endTime}
                            onChange={handleEndTime}
                            required
                          />
                        </Form.Group>
                      </Col>

                      <Col md={12}>
                        <Form.Group className="mb-3">
                          <Form.Label>Jam Praktik</Form.Label>
                          <Form.Control
                            name="timings"
                            type="text"
                            value={doctor.timings}
                            onChange={handleChange}
                            placeholder="Contoh: 09:00 - 17:00"
                            required
                          />
                        </Form.Group>
                      </Col>

                      <Col md={12}>
                        <Form.Group className="mb-4">
                          <Form.Label>Alamat Praktik</Form.Label>
                          <Form.Control
                            name="address"
                            as="textarea"
                            rows={3}
                            placeholder="Masukkan alamat praktik"
                            value={doctor.address}
                            onChange={handleChange}
                            required
                          />
                        </Form.Group>
                      </Col>
                    </Row>

                    <Button
                      type="submit"
                      variant="dark"
                      size="lg"
                      className="w-100"
                    >
                      Daftar Sebagai Dokter
                    </Button>
                  </Form>

                  <div className="text-center mt-4">
                    <p className="mb-0">
                      Sudah punya akun? <Link to="/login">Login</Link>
                    </p>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default RegisterDoctor;
