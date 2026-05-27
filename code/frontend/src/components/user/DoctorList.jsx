import React from "react";
import { Card, Button, Badge } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const DoctorList = ({ doctor, userdata }) => {
  const navigate = useNavigate();

  const handleBooking = () => {
    navigate(`/book-doctor/${doctor._id}`, {
      state: {
        doctor,
        userdata,
      },
    });
  };

  const imageUrl = doctor?.profilePhoto?.path
    ? `http://localhost:8001${doctor.profilePhoto.path}`
    : "https://via.placeholder.com/58?text=Dr";

  return (
    <Card className="mb-4 shadow-sm border-0" style={{ borderRadius: "16px" }}>
      <Card.Body>
        <div className="d-flex align-items-center mb-3">
          <img
            src={imageUrl}
            alt={doctor.fullName}
            style={{
              width: "58px",
              height: "58px",
              borderRadius: "50%",
              objectFit: "cover",
              border: "2px solid #212529",
            }}
          />

          <div className="ms-3">
            <h5 className="mb-1">Dr. {doctor.fullName}</h5>
            <Badge bg="success">{doctor.status}</Badge>
          </div>
        </div>

        <p className="mb-2">
          <strong>Spesialis:</strong> {doctor.specialization || "-"}
        </p>

        <p className="mb-2">
          <strong>Pengalaman:</strong> {doctor.experience || "-"}
        </p>

        <p className="mb-2">
          <strong>Jam Praktik:</strong> {doctor.timings || "-"}
        </p>

        <p className="mb-3">
          <strong>Biaya:</strong> Rp {doctor.fees || 0}
        </p>

        <Button variant="dark" className="w-100" onClick={handleBooking}>
          Booking Sekarang
        </Button>
      </Card.Body>
    </Card>
  );
};

export default DoctorList;
