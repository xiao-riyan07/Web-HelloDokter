const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const userSchema = require("../schemas/userModel");
const docSchema = require("../schemas/docModel");
const appointmentSchema = require("../schemas/appointmentModel");
const profileUpdateRequestSchema = require("../schemas/profileUpdateRequestModel");

const requestProfileUpdateController = async (req, res) => {
  try {
    const userId = req.user?._id || req.body.userId;

    if (!userId) {
      return res.status(400).send({
        success: false,
        message: "User ID tidak ditemukan dari token",
      });
    }

    const user = await userSchema.findById(userId);

    if (!user) {
      return res.status(404).send({
        success: false,
        message: "User tidak ditemukan",
      });
    }

    let profilePhoto = {
      filename: "",
      path: "",
    };

    if (req.file) {
      profilePhoto = {
        filename: req.file.filename,
        path: `/uploads/${req.file.filename}`,
      };
    }

    const updateData = {
      fullName: req.body.fullName,
      email: req.body.email,
      phone: req.body.phone,
      specialization: req.body.specialization,
      experience: req.body.experience,
      fees: req.body.fees,
      address: req.body.address,
      timings: req.body.timings,
    };

    Object.keys(updateData).forEach((key) => {
      if (!updateData[key]) {
        delete updateData[key];
      }
    });

    const request = new profileUpdateRequestSchema({
      userId,
      role: user.role,
      updateData,
      profilePhoto,
      status: "pending",
    });

    await request.save();

    const adminUser = await userSchema.findOne({ role: "admin" });

    if (adminUser) {
      adminUser.notification.push({
        type: "profile-update-request",
        message: `${user.fullName} mengajukan perubahan profil`,
        data: {
          requestId: request._id,
          userId,
          onClickPath: "/adminhome",
        },
      });

      await adminUser.save();
    }

    return res.status(201).send({
      success: true,
      message: "Permintaan update profil berhasil dikirim ke admin",
      data: request,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).send({
      success: false,
      message: "Gagal mengirim request update profil",
      error: error.message,
    });
  }
};

// REGISTER USER / DOCTOR
const registerController = async (req, res) => {
  try {
    const existsUser = await userSchema.findOne({ email: req.body.email });

    if (existsUser) {
      return res.status(200).send({
        message: "User already exists",
        success: false,
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(req.body.password, salt);

    let profilePhoto = {
      filename: "",
      path: "",
    };

    if (req.file) {
      profilePhoto = {
        filename: req.file.filename,
        path: `/uploads/${req.file.filename}`,
      };
    }

    const newUser = new userSchema({
      fullName: req.body.fullName,
      email: req.body.email,
      password: hashedPassword,
      phone: req.body.phone,
      role: req.body.role === "doctor" ? "doctor" : "user",
      isdoctor: false,
      profilePhoto,
      notification: [],
      seennotification: [],
    });

    const savedUser = await newUser.save();

    if (req.body.role === "doctor") {
      const newDoctor = new docSchema({
        userId: savedUser._id,
        fullName: req.body.fullName,
        email: req.body.email,
        phone: req.body.phone,
        specialization: req.body.specialization,
        experience: req.body.experience,
        fees: req.body.fees,
        address: req.body.address,
        timings: req.body.timings || "09:00 - 17:00",
        profilePhoto,
        status: "pending",
      });

      await newDoctor.save();

      const adminUser = await userSchema.findOne({ role: "admin" });

      if (adminUser) {
        adminUser.notification.push({
          type: "doctor-register-request",
          message: `${req.body.fullName} mendaftar sebagai dokter`,
          data: {
            doctorId: newDoctor._id,
            userId: savedUser._id,
            fullName: req.body.fullName,
            onClickPath: "/adminhome",
          },
        });

        await adminUser.save();
      }
    }

    return res.status(201).send({
      message:
        req.body.role === "doctor"
          ? "Doctor registered successfully. Waiting admin approval."
          : "Register Success",
      success: true,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).send({
      success: false,
      message: error.message,
    });
  }
};

// LOGIN
const loginController = async (req, res) => {
  try {
    const user = await userSchema.findOne({ email: req.body.email });

    if (!user) {
      return res.status(200).send({
        message: "User not found",
        success: false,
      });
    }

    const isMatch = await bcrypt.compare(req.body.password, user.password);

    if (!isMatch) {
      return res.status(200).send({
        message: "Invalid email or password",
        success: false,
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role,
      },
      process.env.JWT_KEY,
      {
        expiresIn: "1d",
      },
    );

    user.password = undefined;

    return res.status(200).send({
      message: "Login success successfully",
      success: true,
      token,
      userData: user,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).send({
      success: false,
      message: error.message,
    });
  }
};

// GET USER DATA
const authController = async (req, res) => {
  try {
    const user = await userSchema.findById(req.body.userId).select("-password");

    if (!user) {
      return res.status(200).send({
        message: "User not found",
        success: false,
      });
    }

    return res.status(200).send({
      success: true,
      data: user,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).send({
      message: "Auth error",
      success: false,
      error,
    });
  }
};

// APPLY DOCTOR FROM EXISTING USER
const docController = async (req, res) => {
  try {
    const { doctor, userId } = req.body;

    const existingDoctor = await docSchema.findOne({ userId });

    if (existingDoctor) {
      return res.status(200).send({
        success: false,
        message: "Doctor request already exists",
      });
    }

    const newDoctor = new docSchema({
      ...doctor,
      userId: userId.toString(),
      timings: doctor.timings || "09:00 - 17:00",
      status: "pending",
    });

    await newDoctor.save();

    await userSchema.findByIdAndUpdate(userId, {
      role: "doctor",
      isdoctor: false,
    });

    const adminUser = await userSchema.findOne({ role: "admin" });

    if (adminUser) {
      adminUser.notification.push({
        type: "apply-doctor-request",
        message: `${newDoctor.fullName} has applied for doctor registration`,
        data: {
          doctorId: newDoctor._id,
          userId,
          fullName: newDoctor.fullName,
          onClickPath: "/adminhome",
        },
      });

      await adminUser.save();
    }

    return res.status(201).send({
      success: true,
      message: "Doctor registration request sent successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).send({
      success: false,
      message: "Error while applying",
      error: error.message,
    });
  }
};

// NOTIFICATION READ
const getallnotificationController = async (req, res) => {
  try {
    const user = await userSchema.findById(req.body.userId);

    const seennotification = user.seennotification || [];
    const notification = user.notification || [];

    seennotification.push(...notification);

    user.notification = [];
    user.seennotification = seennotification;

    const updatedUser = await user.save();
    updatedUser.password = undefined;

    return res.status(200).send({
      success: true,
      message: "All notifications marked as read",
      data: updatedUser,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).send({
      message: "Unable to fetch notification",
      success: false,
      error,
    });
  }
};

// DELETE NOTIFICATION
const deleteallnotificationController = async (req, res) => {
  try {
    const user = await userSchema.findById(req.body.userId);

    user.notification = [];
    user.seennotification = [];

    const updatedUser = await user.save();
    updatedUser.password = undefined;

    return res.status(200).send({
      success: true,
      message: "Notification deleted",
      data: updatedUser,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).send({
      message: "Unable to delete notification",
      success: false,
      error,
    });
  }
};

// USER SEE APPROVED DOCTORS ONLY
const getAllDoctorsControllers = async (req, res) => {
  try {
    const docUsers = await docSchema.find({ status: "approved" });

    return res.status(200).send({
      message: "Approved doctors data list",
      success: true,
      data: docUsers,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).send({
      message: "Something went wrong",
      success: false,
      error,
    });
  }
};

// BOOK APPOINTMENT
const appointmentController = async (req, res) => {
  try {
    let userInfo = req.body.userInfo;
    let doctorInfo = req.body.doctorInfo;

    if (typeof userInfo === "string") {
      userInfo = JSON.parse(userInfo);
    }

    if (typeof doctorInfo === "string") {
      doctorInfo = JSON.parse(doctorInfo);
    }

    if (!req.body.doctorId) {
      return res.status(400).send({
        success: false,
        message: "Doctor ID is required",
      });
    }

    if (!req.body.date) {
      return res.status(400).send({
        success: false,
        message: "Date is required",
      });
    }

    const doctor = await docSchema.findById(req.body.doctorId);

    if (!doctor) {
      return res.status(404).send({
        success: false,
        message: "Doctor not found",
      });
    }

    if (doctor.status !== "approved") {
      return res.status(400).send({
        success: false,
        message: "Doctor is not approved",
      });
    }

    let documentData = null;

    if (req.file) {
      documentData = {
        filename: req.file.filename,
        path: `/uploads/${req.file.filename}`,
      };
    }

    const newAppointment = new appointmentSchema({
      userId: userInfo._id,
      doctorId: doctor._id,
      userInfo,
      doctorInfo: doctor,
      date: req.body.date,
      document: documentData,
      status: "pending",
    });

    await newAppointment.save();

    const doctorUser = await userSchema.findById(doctor.userId);

    if (doctorUser) {
      doctorUser.notification.push({
        type: "new-booking",
        message: `Booking baru dari ${userInfo.fullName}`,
        data: {
          appointmentId: newAppointment._id,
          onClickPath: "/doctorhome",
        },
      });

      await doctorUser.save();
    }

    return res.status(200).send({
      message: "Booking berhasil dikirim ke dokter",
      success: true,
      data: newAppointment,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).send({
      message: "Gagal membuat booking",
      success: false,
      error: error.message,
    });
  }
};


// USER APPOINTMENTS
const getAllUserAppointments = async (req, res) => {
  try {
    const currentUserId =
      req.body.userId || req.query.userId || req.user?._id?.toString();

    const allAppointments = await appointmentSchema
      .find({})
      .sort({ createdAt: -1 });

    const userAppointments = allAppointments.filter((appointment) => {
      return (
        appointment.userId?.toString() === currentUserId?.toString() ||
        appointment.userInfo?._id?.toString() === currentUserId?.toString()
      );
    });

    const doctorIds = userAppointments.map(
      (appointment) => appointment.doctorId,
    );

    const doctors = await docSchema.find({
      _id: { $in: doctorIds },
    });

    const appointmentsWithDoctor = userAppointments.map((appointment) => {
      const doctor = doctors.find(
        (doc) => doc._id.toString() === appointment.doctorId?.toString(),
      );

      return {
        ...appointment.toObject(),
        docName: doctor ? doctor.fullName : appointment.doctorInfo?.fullName,
        specialization: doctor
          ? doctor.specialization
          : appointment.doctorInfo?.specialization,
      };
    });

    return res.status(200).send({
      message: "User appointments fetched successfully",
      success: true,
      data: appointmentsWithDoctor,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).send({
      message: "Something went wrong",
      success: false,
      error,
    });
  }
};


// USER DOCUMENTS
const getDocsController = async (req, res) => {
  try {
    const user = await userSchema.findById(req.body.userId);
    const allDocs = user.documents;

    if (!allDocs) {
      return res.status(201).send({
        message: "No documents",
        success: true,
      });
    }

    return res.status(200).send({
      message: "Documents fetched successfully",
      success: true,
      data: allDocs,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).send({
      message: "Something went wrong",
      success: false,
      error,
    });
  }
};

// ALL USERS
const getAllUsersController = async (req, res) => {
  try {
    const users = await userSchema.find().select("-password");

    return res.status(200).send({
      success: true,
      message: "All users fetched successfully",
      data: users,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).send({
      success: false,
      message: "Error fetching users",
    });
  }
};

module.exports = {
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
};
