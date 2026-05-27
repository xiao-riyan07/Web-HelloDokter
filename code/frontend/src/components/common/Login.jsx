import React, { useState } from "react";
import axios from "axios";
import { message } from "antd";
import { Link } from "react-router-dom";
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
import LoginIcon from "@mui/icons-material/Login";

const Login = () => {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const redirectByRole = (role) => {
    if (role === "admin") {
      window.location.href = "/adminhome";
    } else if (role === "doctor") {
      window.location.href = "/doctorhome";
    } else {
      window.location.href = "/userhome";
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:8001/api/user/login",
        user,
      );

      if (res.data.success) {
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("userData", JSON.stringify(res.data.userData));

        message.success("Login berhasil");
        redirectByRole(res.data.userData.role);
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      message.error("Login gagal");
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
            <Col lg={5} md={8}>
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
                      <LoginIcon />
                    </div>

                    <h2 className="fw-bold mb-1">Login Akun</h2>
                    <p className="text-muted mb-0">
                      Masuk sebagai User, Dokter, atau Admin.
                    </p>
                  </div>

                  <Form onSubmit={handleSubmit}>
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

                    <Form.Group className="mb-4">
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

                    <Button
                      type="submit"
                      variant="dark"
                      size="lg"
                      className="w-100"
                    >
                      Login
                    </Button>
                  </Form>

                  <div className="text-center mt-4">
                    <p className="mb-2">
                      Belum punya akun pasien?{" "}
                      <Link to="/register">Daftar User</Link>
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

export default Login;
