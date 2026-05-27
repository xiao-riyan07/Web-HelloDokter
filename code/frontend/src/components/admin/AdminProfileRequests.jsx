import React, { useEffect, useState } from "react";
import axios from "axios";
import { message } from "antd";
import { Alert, Badge, Button, Container, Table } from "react-bootstrap";

const AdminProfileRequests = () => {
  const [requests, setRequests] = useState([]);

  const getRequests = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8001/api/admin/profile-update-requests",
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        },
      );

      if (res.data.success) {
        setRequests(res.data.data);
      }
    } catch (error) {
      console.log(error);
      message.error("Gagal mengambil request profil");
    }
  };

  useEffect(() => {
    getRequests();
  }, []);

  const approveRequest = async (requestId) => {
    try {
      const res = await axios.post(
        "http://localhost:8001/api/admin/approve-profile-update",
        { requestId },
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        },
      );

      if (res.data.success) {
        message.success("Request profil disetujui");
        getRequests();
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      message.error("Gagal approve request");
    }
  };

  const rejectRequest = async (requestId) => {
    try {
      const res = await axios.post(
        "http://localhost:8001/api/admin/reject-profile-update",
        { requestId },
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        },
      );

      if (res.data.success) {
        message.success("Request profil ditolak");
        getRequests();
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      message.error("Gagal reject request");
    }
  };

  const statusBadge = (status) => {
    if (status === "approved") return <Badge bg="success">Approved</Badge>;
    if (status === "rejected") return <Badge bg="danger">Rejected</Badge>;
    return <Badge bg="warning">Pending</Badge>;
  };

  return (
    <Container fluid>
      <div className="p-4 mb-4 bg-light rounded shadow-sm">
        <h2 className="fw-bold mb-2">Request Perubahan Profil</h2>
        <p className="text-muted mb-0">
          Admin menyetujui perubahan data user dan dokter sebelum aktif.
        </p>
      </div>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>No</th>
            <th>Foto Baru</th>
            <th>Nama Akun</th>
            <th>Role</th>
            <th>Data Diajukan</th>
            <th>Status</th>
            <th>Aksi</th>
          </tr>
        </thead>

        <tbody>
          {requests.length > 0 ? (
            requests.map((item, index) => (
              <tr key={item._id}>
                <td>{index + 1}</td>
                <td>
                  <img
                    src={
                      item.profilePhoto?.path
                        ? `http://localhost:8001${item.profilePhoto.path}`
                        : "https://via.placeholder.com/50"
                    }
                    alt="profile"
                    style={{
                      width: "50px",
                      height: "50px",
                      borderRadius: "50%",
                      objectFit: "cover",
                    }}
                  />
                </td>
                <td>{item.userId?.fullName || "-"}</td>
                <td>{item.role}</td>
                <td>
                  {Object.entries(item.updateData || {}).map(([key, value]) => (
                    <div key={key}>
                      <strong>{key}:</strong> {value}
                    </div>
                  ))}
                </td>
                <td>{statusBadge(item.status)}</td>
                <td>
                  {item.status === "pending" ? (
                    <>
                      <Button
                        size="sm"
                        variant="success"
                        className="mx-1"
                        onClick={() => approveRequest(item._id)}
                      >
                        Approve
                      </Button>

                      <Button
                        size="sm"
                        variant="danger"
                        className="mx-1"
                        onClick={() => rejectRequest(item._id)}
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
              <td colSpan={7}>
                <Alert variant="info">
                  <Alert.Heading>Belum ada request profil</Alert.Heading>
                </Alert>
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </Container>
  );
};

export default AdminProfileRequests;
