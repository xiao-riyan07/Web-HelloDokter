import React, { useEffect, useState } from "react";
import axios from "axios";
import { message } from "antd";
import { Alert, Badge, Container, Table } from "react-bootstrap";

const AdminAppointments = () => {
  const [appointments, setAppointments] = useState([]);

  const getAppointments = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8001/api/admin/displayallappointments",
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
      message.error("Gagal mengambil data booking");
    }
  };

  useEffect(() => {
    getAppointments();
  }, []);

  const statusBadge = (status) => {
    if (status === "confirmed") return <Badge bg="success">Diterima</Badge>;
    if (status === "cancelled") return <Badge bg="danger">Ditolak</Badge>;
    return <Badge bg="warning">Pending</Badge>;
  };

  return (
    <Container fluid>
      <div className="p-4 mb-4 bg-light rounded shadow-sm">
        <h2 className="fw-bold mb-2">Data Booking</h2>
        <p className="text-muted mb-0">
          Pantau semua booking antara pasien dan dokter.
        </p>
      </div>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>No</th>
            <th>Pasien</th>
            <th>No HP Pasien</th>
            <th>Dokter</th>
            <th>Spesialis</th>
            <th>Tanggal</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {appointments.length > 0 ? (
            appointments.map((item, index) => (
              <tr key={item._id}>
                <td>{index + 1}</td>
                <td>{item.userInfo?.fullName || "-"}</td>
                <td>{item.userInfo?.phone || "-"}</td>
                <td>{item.doctorInfo?.fullName || "-"}</td>
                <td>{item.doctorInfo?.specialization || "-"}</td>
                <td>{item.date || "-"}</td>
                <td>{statusBadge(item.status)}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={7}>
                <Alert variant="info">
                  <Alert.Heading>Belum ada data booking</Alert.Heading>
                  <p>
                    Booking pasien akan muncul setelah user melakukan booking
                    dokter.
                  </p>
                </Alert>
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </Container>
  );
};

export default AdminAppointments;
