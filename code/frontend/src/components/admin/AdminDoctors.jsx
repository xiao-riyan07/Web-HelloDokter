import React, { useEffect, useState } from "react";
import axios from "axios";
import { message } from "antd";
import { Alert, Badge, Button, Container, Table } from "react-bootstrap";

const AdminDoctors = () => {
  const [doctors, setDoctors] = useState([]);

  const getDoctors = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8001/api/admin/getalldoctors",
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

  const handleApprove = async (doctorId, userid) => {
    try {
      const res = await axios.post(
        "http://localhost:8001/api/admin/getapprove",
        {
          doctorId,
          userid,
        },
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        },
      );

      if (res.data.success) {
        message.success("Dokter berhasil disetujui");
        getDoctors();
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      message.error("Gagal approve dokter");
    }
  };

  const handleReject = async (doctorId, userid) => {
    try {
      const res = await axios.post(
        "http://localhost:8001/api/admin/getreject",
        {
          doctorId,
          userid,
        },
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        },
      );

      if (res.data.success) {
        message.success("Dokter berhasil ditolak");
        getDoctors();
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      message.error("Gagal reject dokter");
    }
  };

  useEffect(() => {
    getDoctors();
  }, []);

  const statusBadge = (status) => {
    if (status === "approved") {
      return <Badge bg="success">Approved</Badge>;
    }

    if (status === "rejected") {
      return <Badge bg="danger">Rejected</Badge>;
    }

    return <Badge bg="warning">Pending</Badge>;
  };

  return (
    <Container fluid>
      <div className="p-4 mb-4 bg-light rounded shadow-sm">
        <h2 className="fw-bold mb-2">Manajemen Dokter</h2>
        <p className="text-muted mb-0">
          Approve atau reject pendaftaran dokter. Dokter hanya tampil di
          dashboard user setelah status menjadi approved.
        </p>
      </div>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>No</th>
            <th>Nama Dokter</th>
            <th>Email</th>
            <th>No HP</th>
            <th>Spesialis</th>
            <th>Pengalaman</th>
            <th>Jam Praktik</th>
            <th>Biaya</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {doctors.length > 0 ? (
            doctors.map((doctor, index) => (
              <tr key={doctor._id}>
                <td>{index + 1}</td>
                <td>Dr. {doctor.fullName || "-"}</td>
                <td>{doctor.email || "-"}</td>
                <td>{doctor.phone || "-"}</td>
                <td>{doctor.specialization || "-"}</td>
                <td>{doctor.experience || "-"}</td>
                <td>{doctor.timings || "-"}</td>
                <td>Rp {doctor.fees || 0}</td>
                <td>{statusBadge(doctor.status)}</td>
                <td>
                  {doctor.status === "pending" ? (
                    <>
                      <Button
                        size="sm"
                        variant="success"
                        className="mx-1"
                        onClick={() => handleApprove(doctor._id, doctor.userId)}
                      >
                        Approve
                      </Button>

                      <Button
                        size="sm"
                        variant="danger"
                        className="mx-1"
                        onClick={() => handleReject(doctor._id, doctor.userId)}
                      >
                        Reject
                      </Button>
                    </>
                  ) : (
                    <span className="text-muted">Sudah diproses</span>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={10}>
                <Alert variant="info">
                  <Alert.Heading>Belum ada data dokter</Alert.Heading>
                  <p>
                    Data dokter akan muncul setelah dokter melakukan pendaftaran
                    melalui halaman Daftar Jadi Dokter.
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

export default AdminDoctors;
