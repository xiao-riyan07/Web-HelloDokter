const express = require("express");

let authMiddleware = require("../middlewares/authMiddleware");

if (typeof authMiddleware !== "function") {
  authMiddleware = authMiddleware.authMiddleware;
}

const {
  updateDoctorProfileController,
  getAllDoctorAppointmentsController,
  handleStatusController,
  documentDownloadController,
} = require("../controllers/doctorC");

const router = express.Router();

router.post(
  "/updatedoctorprofile",
  authMiddleware,
  updateDoctorProfileController,
);

router.get(
  "/getdoctorappointments",
  authMiddleware,
  getAllDoctorAppointmentsController,
);

router.post("/handlestatus", authMiddleware, handleStatusController);

router.get("/documentdownload", authMiddleware, documentDownloadController);

module.exports = router;
