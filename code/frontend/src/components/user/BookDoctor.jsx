import React, { useState } from "react";
import axios from "axios";
import { message } from "antd";
import { Button, Card, Container, Form } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";

const BookDoctor = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const doctor = location.state?.doctor;
  const userdata = location.state?.userdata;

  const [date, setDate] = useState("");
  const [image, setImage] = useState(null);

  if (!doctor || !userdata) {
    return (
      <Container className="mt-5">
        <Card className="p-4">
          <h4>Data dokter tidak ditemukan</h4>
          <Button variant="dark" onClick={() => navigate("/userhome")}>
            Kembali
          </Button>
        </Card>
      </Container>
    );
  }

  const handleBooking = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("doctorId", doctor._id);
      formData.append("date", date);
      formData.append("userInfo", JSON.stringify(userdata));
      formData.append("doctorInfo", JSON.stringify(doctor));

      if (image) {
        formData.append("image", image);
      }

      const res = await axios.post(
        "http://localhost:8001/api/user/getappointment",
        formData,
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
            "Content-Type": "multipart/form-data",
          },
        },
      );

      if (res.data.success) {
        message.success("Booking berhasil dikirim ke dokter");
        navigate("/userhome");
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      message.error("Gagal booking dokter");
    }
  };

  return (
    <Container className="mt-5 mb-5">
      <Card className="p-4 shadow border-0">
        <h2 className="mb-3">Booking Dokter</h2>

        <Card className="p-3 mb-4 bg-light border-0">
          <h4>Dr. {doctor.fullName}</h4>
          <p className="mb-1">
            <strong>Spesialis:</strong> {doctor.specialization}
          </p>
          <p className="mb-1">
            <strong>Jam Praktik:</strong> {doctor.timings}
          </p>
          <p className="mb-1">
            <strong>Biaya:</strong> Rp {doctor.fees}
          </p>
        </Card>

        <Form onSubmit={handleBooking}>
          <Form.Group className="mb-3">
            <Form.Label>Tanggal Booking</Form.Label>
            <Form.Control
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Upload Dokumen Opsional</Form.Label>
            <Form.Control
              type="file"
              onChange={(e) => setImage(e.target.files[0])}
            />
          </Form.Group>

          <Button type="submit" variant="dark" className="w-100">
            Kirim Booking
          </Button>
        </Form>
      </Card>
    </Container>
  );
};

export default BookDoctor;
