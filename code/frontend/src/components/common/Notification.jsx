import React, { useEffect, useState } from "react";
import axios from "axios";
import { message } from "antd";
import { Badge, Button, Card, Container, ListGroup } from "react-bootstrap";
import NotificationsIcon from "@mui/icons-material/Notifications";
import DeleteIcon from "@mui/icons-material/Delete";
import DoneAllIcon from "@mui/icons-material/DoneAll";

const Notification = () => {
  const [user, setUser] = useState({});
  const [notifications, setNotifications] = useState([]);
  const [seenNotifications, setSeenNotifications] = useState([]);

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
        setUser(res.data.data);
        setNotifications(res.data.data.notification || []);
        setSeenNotifications(res.data.data.seennotification || []);
        localStorage.setItem("userData", JSON.stringify(res.data.data));
      }
    } catch (error) {
      console.log(error);
      message.error("Gagal mengambil notifikasi");
    }
  };

  const markAllAsRead = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8001/api/user/getallnotification",
        {},
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        },
      );

      if (res.data.success) {
        message.success("Semua notifikasi ditandai sudah dibaca");
        getUserData();
      }
    } catch (error) {
      console.log(error);
      message.error("Gagal menandai notifikasi");
    }
  };

  const deleteAllNotifications = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8001/api/user/deleteallnotification",
        {},
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        },
      );

      if (res.data.success) {
        message.success("Semua notifikasi berhasil dihapus");
        getUserData();
      }
    } catch (error) {
      console.log(error);
      message.error("Gagal menghapus notifikasi");
    }
  };

  useEffect(() => {
    getUserData();
  }, []);

  const renderNotificationItem = (item, index, type) => {
    return (
      <ListGroup.Item
        key={index}
        className="d-flex justify-content-between align-items-start p-3"
      >
        <div>
          <div className="fw-bold mb-1">{item.type || "Notification"}</div>

          <div className="text-muted">{item.message || "-"}</div>
        </div>

        <Badge bg={type === "new" ? "primary" : "secondary"}>
          {type === "new" ? "Baru" : "Dibaca"}
        </Badge>
      </ListGroup.Item>
    );
  };

  return (
    <Container fluid>
      <div className="p-4 mb-4 bg-light rounded shadow-sm">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
          <div>
            <h2 className="fw-bold mb-2">
              <NotificationsIcon className="me-2" />
              Notification Center
            </h2>
            <p className="text-muted mb-0">
              Kelola semua notifikasi akun kamu secara profesional.
            </p>
          </div>

          <div>
            <Button
              variant="outline-success"
              size="sm"
              className="me-2"
              onClick={markAllAsRead}
              disabled={notifications.length === 0}
            >
              <DoneAllIcon fontSize="small" /> Tandai Dibaca
            </Button>

            <Button
              variant="outline-danger"
              size="sm"
              onClick={deleteAllNotifications}
              disabled={
                notifications.length === 0 && seenNotifications.length === 0
              }
            >
              <DeleteIcon fontSize="small" /> Hapus Semua
            </Button>
          </div>
        </div>
      </div>

      <Card className="border-0 shadow-sm mb-4">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold mb-0">Notifikasi Baru</h5>
            <Badge bg="primary">{notifications.length}</Badge>
          </div>

          {notifications.length > 0 ? (
            <ListGroup>
              {notifications.map((item, index) =>
                renderNotificationItem(item, index, "new"),
              )}
            </ListGroup>
          ) : (
            <div className="text-center text-muted py-4">
              Tidak ada notifikasi baru.
            </div>
          )}
        </Card.Body>
      </Card>

      <Card className="border-0 shadow-sm">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold mb-0">Riwayat Notifikasi</h5>
            <Badge bg="secondary">{seenNotifications.length}</Badge>
          </div>

          {seenNotifications.length > 0 ? (
            <ListGroup>
              {seenNotifications.map((item, index) =>
                renderNotificationItem(item, index, "seen"),
              )}
            </ListGroup>
          ) : (
            <div className="text-center text-muted py-4">
              Belum ada riwayat notifikasi.
            </div>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
};

export default Notification;
