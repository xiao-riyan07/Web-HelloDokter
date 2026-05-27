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
import PersonAddIcon from "@mui/icons-material/PersonAdd";

const Register = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
    role: "user",
    profilePhoto: null,
  });

  const [preview, setPreview] = useState("");

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];

    setUser({
      ...user,
      profilePhoto: file,
    });

    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("fullName", user.fullName);
      formData.append("email", user.email);
      formData.append("password", user.password);
      formData.append("phone", user.phone);
      formData.append("role", "user");

      if (user.profilePhoto) {
        formData.append("profilePhoto", user.profilePhoto);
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
        message.success("Registrasi user berhasil");
        navigate("/login");
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      message.error("Registrasi gagal");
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
          <Row className="justify-content-center align-items-center">
            <Col lg={6} md={8}>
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
                      <PersonAddIcon />
                    </div>

                    <h2 className="fw-bold mb-1">Daftar Akun User</h2>
                    <p className="text-muted mb-0">
                      Buat akun pasien untuk booking dokter.
                    </p>
                  </div>

                  <Form onSubmit={handleSubmit}>
                    <div className="text-center mb-4">
                      <img
                        src={
                          preview || "https://via.placeholder.com/120?text=Foto"
                        }
                        alt="Preview Profil"
                        style={{
                          width: "120px",
                          height: "120px",
                          borderRadius: "50%",
                          objectFit: "cover",
                          border: "3px solid #212529",
                        }}
                      />
                    </div>

                    <Form.Group className="mb-3">
                      <Form.Label>Foto Profil</Form.Label>
                      <Form.Control
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoChange}
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Nama Lengkap</Form.Label>
                      <Form.Control
                        name="fullName"
                        type="text"
                        placeholder="Masukkan nama lengkap"
                        value={user.fullName}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Email</Form.Label>
                      <Form.Control
                        name="email"
                        type="email"
                        placeholder="Masukkan email"
                        value={user.email}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-3">
                      <Form.Label>Password</Form.Label>
                      <Form.Control
                        name="password"
                        type="password"
                        placeholder="Masukkan password"
                        value={user.password}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>

                    <Form.Group className="mb-4">
                      <Form.Label>No HP</Form.Label>
                      <Form.Control
                        name="phone"
                        type="text"
                        placeholder="Masukkan nomor HP"
                        value={user.phone}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>

                    <Button
                      type="submit"
                      variant="dark"
                      size="lg"
                      className="w-100"
                    >
                      Daftar User
                    </Button>
                  </Form>

                  <div className="text-center mt-4">
                    <p className="mb-2">
                      Sudah punya akun? <Link to="/login">Login</Link>
                    </p>

                    <p className="mb-0">
                      Ingin menjadi dokter?{" "}
                      <Link to="/register-doctor">Daftar Jadi Dokter</Link>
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

export default Register;
