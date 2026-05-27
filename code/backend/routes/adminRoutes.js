const express = require("express");

let authMiddleware = require("../middlewares/authMiddleware");

if (typeof authMiddleware !== "function") {
  authMiddleware = authMiddleware.authMiddleware;
}

const {
  getAllUsersControllers,
  getAllDoctorsControllers,
  getStatusApproveController,
  getStatusRejectController,
  displayAllAppointmentController,
  getProfileUpdateRequestsController,
  approveProfileUpdateController,
  rejectProfileUpdateController,
} = require("../controllers/adminC");

const router = express.Router();

router.get("/getallusers", authMiddleware, getAllUsersControllers);

router.get("/getalldoctors", authMiddleware, getAllDoctorsControllers);

router.post("/getapprove", authMiddleware, getStatusApproveController);

router.post("/getreject", authMiddleware, getStatusRejectController);

router.get(
  "/profile-update-requests",
  authMiddleware,
  getProfileUpdateRequestsController,
);

router.post(
  "/approve-profile-update",
  authMiddleware,
  approveProfileUpdateController,
);

router.post(
  "/reject-profile-update",
  authMiddleware,
  rejectProfileUpdateController,
);

router.get(
  "/displayallappointments",
  authMiddleware,
  displayAllAppointmentController,
);

module.exports = router;
