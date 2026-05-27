import React, { useEffect, useState } from "react";
import axios from "axios";
import { message } from "antd";
import { Alert, Badge, Container, Table } from "react-bootstrap";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);

  const getUsers = async () => {
    try {
      const res = await axios.get(
        "http://localhost:8001/api/admin/getallusers",
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        },
      );

      if (res.data.success) {
        setUsers(res.data.data);
      }
    } catch (error) {
      console.log(error);
      message.error("Gagal mengambil data user");
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  const roleBadge = (role) => {
    if (role === "admin") return <Badge bg="dark">Admin</Badge>;
    if (role === "doctor") return <Badge bg="success">Doctor</Badge>;
    return <Badge bg="primary">User</Badge>;
  };

  const doctorBadge = (isdoctor) => {
    if (isdoctor) return <Badge bg="success">Approved Doctor</Badge>;
    return <Badge bg="secondary">-</Badge>;
  };

  return (
    <Container fluid>
      <div className="p-4 mb-4 bg-light rounded shadow-sm">
        <h2 className="fw-bold mb-2">Manajemen User</h2>
        <p className="text-muted mb-0">
          Pantau semua akun yang terdaftar, termasuk user, dokter, dan admin.
        </p>
      </div>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th>No</th>
            <th>Nama</th>
            <th>Email</th>
            <th>No HP</th>
            <th>Role</th>
            <th>Status Dokter</th>
          </tr>
        </thead>

        <tbody>
          {users.length > 0 ? (
            users.map((user, index) => (
              <tr key={user._id}>
                <td>{index + 1}</td>
                <td>{user.fullName || "-"}</td>
                <td>{user.email || "-"}</td>
                <td>{user.phone || "-"}</td>
                <td>{roleBadge(user.role)}</td>
                <td>{doctorBadge(user.isdoctor)}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={6}>
                <Alert variant="info">
                  <Alert.Heading>Belum ada data user</Alert.Heading>
                  <p>User akan muncul setelah melakukan register.</p>
                </Alert>
              </td>
            </tr>
          )}
        </tbody>
      </Table>
    </Container>
  );
};

export default AdminUsers;
