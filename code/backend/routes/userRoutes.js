const express = require("express");
const multer = require("multer");
const path = require("path");

let authMiddleware = require("../middlewares/authMiddleware");

if (typeof authMiddleware !== "function") {
  authMiddleware = authMiddleware.authMiddleware;
}

const {
  registerController,
  loginController,
  authController,
  docController,
  getallnotificationController,
  deleteallnotificationController,
  getAllDoctorsControllers,
  appointmentController,
  getAllUserAppointments,
  getDocsController,
  getAllUsersController,
  requestProfileUpdateController,
} = require("../controllers/userC");

const router = express.Router();

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },

  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

router.post("/register", upload.single("profilePhoto"), registerController);

router.post("/login", loginController);

router.post("/getuserdata", authMiddleware, authController);

router.post("/applydoctor", authMiddleware, docController);

router.post(
  "/getallnotification",
  authMiddleware,
  getallnotificationController,
);

router.post(
  "/deleteallnotification",
  authMiddleware,
  deleteallnotificationController,
);

router.get("/getalldoctorsu", authMiddleware, getAllDoctorsControllers);

router.post(
  "/getappointment",
  authMiddleware,
  upload.single("image"),
  appointmentController,
);

router.get("/getuserappointments", authMiddleware, getAllUserAppointments);

router.get("/getdocs", authMiddleware, getDocsController);

router.get("/getallusers", authMiddleware, getAllUsersController);

router.post(
  "/request-profile-update",
  authMiddleware,
  upload.single("profilePhoto"),
  requestProfileUpdateController,
);


module.exports = router;
