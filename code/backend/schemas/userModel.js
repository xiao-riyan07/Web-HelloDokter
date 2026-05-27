const mongoose = require("mongoose");

const userModel = mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, "Name is required"],
      set: function (value) {
        return value.charAt(0).toUpperCase() + value.slice(1);
      },
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
    },

    password: {
      type: String,
      required: [true, "Password is required"],
    },

    phone: {
      type: String,
      required: [true, "Phone is required"],
    },

    role: {
      type: String,
      enum: ["user", "doctor", "admin"],
      default: "user",
    },

    notification: {
      type: Array,
      default: [],
    },

    seennotification: {
      type: Array,
      default: [],
    },

    isdoctor: {
      type: Boolean,
      default: false,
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
  },
  { timestamps: true },
);

const userSchema = mongoose.model("user", userModel);

module.exports = userSchema;
