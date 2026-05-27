import React from "react";
import { Link } from "react-router-dom";
import {
  Button,
  Card,
  Col,
  Container,
  Nav,
  Navbar,
  Row,
} from "react-bootstrap";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";

const Home = () => {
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

      <section className="py-5 bg-light">
        <Container>
          <Row className="align-items-center">
            <Col md={6} className="mb-4">
              <h1 className="display-5 fw-bold">
                Booking Dokter Lebih Mudah, Cepat, dan Terpercaya
              </h1>

              <p className="text-muted fs-5 mt-3">
                Temukan dokter sesuai spesialis, lakukan booking, dan pantau
                status appointment langsung dari dashboard kamu.
              </p>

              <div className="mt-4">
                <Button
                  as={Link}
                  to="/register"
                  variant="dark"
                  size="lg"
                  className="me-2"
                >
                  Mulai Booking
                </Button>

                <Button
                  as={Link}
                  to="/register-doctor"
                  variant="outline-dark"
                  size="lg"
                >
                  Daftar Jadi Dokter
                </Button>
              </div>
            </Col>

            <Col md={6}>
              <Card
                className="border-0 shadow-lg p-4"
                style={{ borderRadius: "24px" }}
              >
                <Card.Body>
                  <h3 className="fw-bold mb-3">Kenapa MediCareBook?</h3>

                  <div className="d-flex mb-3">
                    <LocalHospitalIcon className="me-3" />
                    <div>
                      <h6 className="fw-bold mb-1">Dokter Terverifikasi</h6>
                      <p className="text-muted mb-0">
                        Dokter harus disetujui admin sebelum tampil ke user.
                      </p>
                    </div>
                  </div>

                  <div className="d-flex mb-3">
                    <CalendarMonthIcon className="me-3" />
                    <div>
                      <h6 className="fw-bold mb-1">Booking Mudah</h6>
                      <p className="text-muted mb-0">
                        User dapat memilih dokter dan mengirim appointment.
                      </p>
                    </div>
                  </div>

                  <div className="d-flex">
                    <VerifiedUserIcon className="me-3" />
                    <div>
                      <h6 className="fw-bold mb-1">Status Transparan</h6>
                      <p className="text-muted mb-0">
                        User bisa melihat apakah booking diterima atau ditolak.
                      </p>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <h2 className="text-center fw-bold mb-4">Alur Sistem</h2>

          <Row>
            <Col md={4} className="mb-3">
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body>
                  <h5 className="fw-bold">1. User Booking</h5>
                  <p className="text-muted">
                    User login, memilih dokter approved, lalu membuat booking.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4} className="mb-3">
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body>
                  <h5 className="fw-bold">2. Dokter Memproses</h5>
                  <p className="text-muted">
                    Dokter menerima notifikasi dan memilih terima atau tolak
                    booking.
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4} className="mb-3">
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body>
                  <h5 className="fw-bold">3. Admin Mengawasi</h5>
                  <p className="text-muted">
                    Admin mengelola dokter, user, approval, dan semua booking.
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
};

export default Home;
