import React, { useEffect, useState } from "react";
import axios from "axios";
import { Badge, Table, Alert, Container } from "react-bootstrap";
import { message } from "antd";

const UserAppointments = () => {
  const [appointments, setAppointments] = useState([]);

  const getAppointments = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8001/api/user/getuserappointments",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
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
    getAppointments();
  }, []);

  const statusBadge = (status) => {
    if (status === "confirmed") {
      return <Badge bg="success">Diterima</Badge>;
    }

    if (status === "cancelled") {
      return <Badge bg="danger">Ditolak</Badge>;
    }

    return <Badge bg="warning">Menunggu</Badge>;
  };

  return (
    <div>
      <h2 className="p-3 text-center">Status Booking Saya</h2>

      <Container>
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama Dokter</th>
              <th>Spesialis</th>
              <th>Tanggal Booking</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {appointments.length > 0 ? (
              appointments.map((appointment, index) => (
                <tr key={appointment._id}>
                  <td>{index + 1}</td>
                  <td>
                    {appointment.docName ||
                      appointment.doctorInfo?.fullName ||
                      "-"}
                  </td>
                  <td>
                    {appointment.specialization ||
                      appointment.doctorInfo?.specialization ||
                      "-"}
                  </td>
                  <td>{appointment.date}</td>
                  <td>{statusBadge(appointment.status)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5}>
                  <Alert variant="info">
                    <Alert.Heading>Belum ada booking</Alert.Heading>
                    <p>Booking dokter kamu akan muncul di sini.</p>
                  </Alert>
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      </Container>
    </div>
  );
};

export default UserAppointments;
