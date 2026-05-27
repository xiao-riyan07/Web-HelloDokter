require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const userSchema = require("./schemas/userModel");

const createAdmin = async () => {
  try {
    const mongoUri = process.env.MONGO_DB;

    console.log("Mongo URI:", mongoUri);

    if (!mongoUri) {
      throw new Error("MONGO_DB tidak ditemukan di file .env");
    }

    await mongoose.connect(mongoUri);

    const existingAdmin = await userSchema.findOne({
      email: "admin@gmail.com",
    });

    if (existingAdmin) {
      console.log("Admin already exists");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash("admin123", 10);

    const admin = new userSchema({
      fullName: "Admin",
      email: "admin@gmail.com",
      password: hashedPassword,
      phone: "08123456789",
      role: "admin",
      isdoctor: false,
      notification: [],
      seennotification: [],
    });

    await admin.save();

    console.log("Admin created successfully");
    console.log("Email: admin@gmail.com");
    console.log("Password: admin123");

    process.exit();
  } catch (error) {
    console.log(error);
    process.exit(1);
  }
};

createAdmin();
