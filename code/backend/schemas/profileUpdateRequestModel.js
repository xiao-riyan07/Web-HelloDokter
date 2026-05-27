const mongoose = require("mongoose");

const profileUpdateRequestSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },

    role: {
      type: String,
      enum: ["user", "doctor"],
      required: true,
    },

    updateData: {
      type: Object,
      required: true,
    },

    profilePhoto: {
      filename: {
        type: String,
        default: "",
      },
      path: {
        type: String,
        default: "",
      },
    },

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model(
  "profileUpdateRequest",
  profileUpdateRequestSchema,
);
