import dotenv from "dotenv";
import connectDb from "../config/db.js";
import User from "../models/User.js";

dotenv.config();

const ensureUser = async ({ fullName, email, userName, password, role, status, createdBy, updatedBy }) => {
  let user = await User.findOne({ email: email.toLowerCase() });

  if (!user) {
    user = new User({
      fullName,
      email: email.toLowerCase(),
      userName,
      password,
      role,
      status,
      createdBy: createdBy || null,
      updatedBy: updatedBy || null,
    });
  } else {
    user.fullName = fullName;
    user.userName = userName;
    user.password = password;
    user.role = role;
    user.status = status;
    user.isDeleted = false;
    if (createdBy) {
      user.createdBy = createdBy;
    }
    if (updatedBy) {
      user.updatedBy = updatedBy;
    }
  }

  await user.save();
  return user;
};

const seedUsers = async () => {
  try {
    await connectDb();

    const adminUser = await ensureUser({
      fullName: "Main Admin",
      email: "admin@example.com",
      userName: "mainadmin",
      password: "Admin@123",
      role: "admin",
      status: "active",
    });

    adminUser.createdBy = adminUser._id;
    adminUser.updatedBy = adminUser._id;
    await adminUser.save();

    await ensureUser({
      fullName: "Basic Manager",
      email: "manager@example.com",
      userName: "basicmanager",
      password: "Manager@123",
      role: "manager",
      status: "active",
      createdBy: adminUser._id,
      updatedBy: adminUser._id,
    });

    await ensureUser({
      fullName: "Normal User",
      email: "user@example.com",
      userName: "normaluser",
      password: "User@123",
      role: "user",
      status: "active",
      createdBy: adminUser._id,
      updatedBy: adminUser._id,
    });

    console.log("Seed users ensured successfully");
    process.exit(0);
  } catch (error) {
    console.error("Seed failed", error.message);
    process.exit(1);
  }
};

seedUsers();
