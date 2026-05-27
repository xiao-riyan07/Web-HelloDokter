import React, { useEffect, useState } from "react";
import axios from "axios";
import { message } from "antd";
import { Button, Card, Col, Container, Form, Row } from "react-bootstrap";

const ProfileSettings = () => {
  const [user, setUser] = useState({});
  const [preview, setPreview] = useState("");
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    specialization: "",
    experience: "",
    fees: "",
    timings: "",
    address: "",
    profilePhoto: null,
  });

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
        const data = res.data.data;

        setUser(data);
        setForm({
          fullName: data.fullName || "",
          email: data.email || "",
          phone: data.phone || "",
          specialization: data.specialization || "",
          experience: data.experience || "",
          fees: data.fees || "",
          timings: data.timings || "",
          address: data.address || "",
          profilePhoto: null,
        });

        if (data.profilePhoto?.path) {
          setPreview(`http://localhost:8001${data.profilePhoto.path}`);
        }
      }
    } catch (error) {
      console.log(error);
      message.error("Gagal mengambil data profil");
    }
  };

  useEffect(() => {
    getUserData();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];

    setForm({
      ...form,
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

      formData.append("fullName", form.fullName);
      formData.append("email", form.email);
      formData.append("phone", form.phone);

      if (user.role === "doctor") {
        formData.append("specialization", form.specialization);
        formData.append("experience", form.experience);
        formData.append("fees", form.fees);
        formData.append("timings", form.timings);
        formData.append("address", form.address);
      }

      if (form.profilePhoto) {
        formData.append("profilePhoto", form.profilePhoto);
      }

      const res = await axios.post(
        "http://localhost:8001/api/user/request-profile-update",
        formData,
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
            "Content-Type": "multipart/form-data",
          },
        },
      );

      if (res.data.success) {
        message.success("Request perubahan profil dikirim ke admin");
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      message.error("Gagal mengirim request perubahan profil");
    }
  };

  return (
    <Container fluid>
      <div className="p-4 mb-4 bg-light rounded shadow-sm">
        <h2 className="fw-bold mb-2">Pengaturan Profil</h2>
        <p className="text-muted mb-0">
          Perubahan data profil akan masuk ke admin dan aktif setelah disetujui.
        </p>
      </div>

      <Card className="border-0 shadow-sm">
        <Card.Body className="p-4">
          <Form onSubmit={handleSubmit}>
            <div className="text-center mb-4">
              <img
                src={preview || "https://via.placeholder.com/130?text=Foto"}
                alt="profile"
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
              <Form.Label>Ganti Foto Profil</Form.Label>
              <Form.Control
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Nama Lengkap</Form.Label>
                  <Form.Control
                    name="fullName"
                    value={form.fullName}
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
                    value={form.email}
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
                    value={form.phone}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>
              </Col>

              {user.role === "doctor" && (
                <>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Spesialis</Form.Label>
                      <Form.Control
                        name="specialization"
                        value={form.specialization}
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
                        value={form.experience}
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
                        value={form.fees}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Jam Praktik</Form.Label>
                      <Form.Control
                        name="timings"
                        value={form.timings}
                        onChange={handleChange}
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
                        value={form.address}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                </>
              )}
            </Row>

            <Button type="submit" variant="dark" size="lg" className="w-100">
              Ajukan Perubahan Profil
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default ProfileSettings;
