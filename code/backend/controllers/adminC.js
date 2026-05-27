const docSchema = require("../schemas/docModel");
const userSchema = require("../schemas/userModel");
const appointmentSchema = require("../schemas/appointmentModel");
const profileUpdateRequestSchema = require("../schemas/profileUpdateRequestModel");

const getProfileUpdateRequestsController = async (req, res) => {
  try {
    const requests = await profileUpdateRequestSchema
      .find()
      .populate("userId", "fullName email role profilePhoto phone")
      .sort({ createdAt: -1 });

    return res.status(200).send({
      success: true,
      message: "Profile update requests fetched successfully",
      data: requests,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).send({
      success: false,
      message: "Gagal mengambil request profile",
    });
  }
};

const approveProfileUpdateController = async (req, res) => {
  try {
    const { requestId } = req.body;

    const request = await profileUpdateRequestSchema.findById(requestId);

    if (!request) {
      return res.status(404).send({
        success: false,
        message: "Request not found",
      });
    }

    const updatePayload = {
      ...request.updateData,
    };

    if (request.profilePhoto?.path) {
      updatePayload.profilePhoto = request.profilePhoto;
    }

    const updatedUser = await userSchema.findByIdAndUpdate(
      request.userId,
      updatePayload,
      { new: true },
    );

    if (updatedUser.role === "doctor") {
      await docSchema.findOneAndUpdate(
        { userId: request.userId },
        updatePayload,
        { new: true },
      );
    }

    request.status = "approved";
    await request.save();

    updatedUser.notification.push({
      type: "profile-update-approved",
      message: "Perubahan profil kamu telah disetujui admin",
      data: {
        onClickPath:
          updatedUser.role === "doctor" ? "/doctorhome" : "/userhome",
      },
    });

    await updatedUser.save();

    return res.status(200).send({
      success: true,
      message: "Profile update approved successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).send({
      success: false,
      message: "Gagal approve profile update",
    });
  }
};

const rejectProfileUpdateController = async (req, res) => {
  try {
    const { requestId } = req.body;

    const request = await profileUpdateRequestSchema.findById(requestId);

    if (!request) {
      return res.status(404).send({
        success: false,
        message: "Request not found",
      });
    }

    request.status = "rejected";
    await request.save();

    const user = await userSchema.findById(request.userId);

    if (user) {
      user.notification.push({
        type: "profile-update-rejected",
        message: "Perubahan profil kamu ditolak admin",
        data: {
          onClickPath: user.role === "doctor" ? "/doctorhome" : "/userhome",
        },
      });

      await user.save();
    }

    return res.status(200).send({
      success: true,
      message: "Profile update rejected successfully",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).send({
      success: false,
      message: "Gagal reject profile update",
    });
  }
};

const getAllUsersControllers = async (req, res) => {
  try {
    const users = await userSchema.find({}).select("-password");

    return res.status(200).send({
      message: "Users data list",
      success: true,
      data: users,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).send({
      message: "Something went wrong",
      success: false,
    });
  }
};

const getAllDoctorsControllers = async (req, res) => {
  try {
    const doctors = await docSchema.find({}).sort({ createdAt: -1 });

    return res.status(200).send({
      message: "Doctor data list",
      success: true,
      data: doctors,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).send({
      message: "Something went wrong",
      success: false,
    });
  }
};

const getStatusApproveController = async (req, res) => {
  try {
    const { doctorId, userid } = req.body;

    const doctor = await docSchema.findByIdAndUpdate(
      doctorId,
      { status: "approved" },
      { new: true },
    );

    if (!doctor) {
      return res.status(404).send({
        success: false,
        message: "Doctor not found",
      });
    }

    const user = await userSchema.findById(userid || doctor.userId);

    if (user) {
      user.role = "doctor";
      user.isdoctor = true;

      user.notification.push({
        type: "doctor-approved",
        message: "Akun dokter kamu telah disetujui admin",
        data: {
          doctorId: doctor._id,
          onClickPath: "/doctorhome",
        },
      });

      await user.save();
    }

    return res.status(200).send({
      message: "Doctor approved successfully",
      success: true,
      data: doctor,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).send({
      message: "Something went wrong",
      success: false,
    });
  }
};

const getStatusRejectController = async (req, res) => {
  try {
    const { doctorId, userid } = req.body;

    const doctor = await docSchema.findByIdAndUpdate(
      doctorId,
      { status: "rejected" },
      { new: true },
    );

    if (!doctor) {
      return res.status(404).send({
        success: false,
        message: "Doctor not found",
      });
    }

    const user = await userSchema.findById(userid || doctor.userId);

    if (user) {
      user.isdoctor = false;

      user.notification.push({
        type: "doctor-rejected",
        message: "Akun dokter kamu ditolak admin",
        data: {
          doctorId: doctor._id,
          onClickPath: "/doctorhome",
        },
      });

      await user.save();
    }

    return res.status(200).send({
      message: "Doctor rejected successfully",
      success: true,
      data: doctor,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).send({
      message: "Something went wrong",
      success: false,
    });
  }
};

const displayAllAppointmentController = async (req, res) => {
  try {
    const appointments = await appointmentSchema.find().sort({ createdAt: -1 });

    return res.status(200).send({
      success: true,
      message: "All bookings fetched successfully",
      data: appointments,
    });
  } catch (error) {
    console.log(error);

    return res.status(500).send({
      success: false,
      message: "Error fetching bookings",
    });
  }
};

module.exports = {
  getAllUsersControllers,
  getAllDoctorsControllers,
  getStatusApproveController,
  getStatusRejectController,
  displayAllAppointmentController,
  getProfileUpdateRequestsController,
  approveProfileUpdateController,
  rejectProfileUpdateController,
};
