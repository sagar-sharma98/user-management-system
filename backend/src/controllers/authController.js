import User from "../models/User.js";
import {
  createLoginResponse,
  findUserForLogin,
  logoutSession,
  refreshLoginSession,
} from "../services/authService.js";
import { makeUserName } from "../utils/userHelper.js";

export const registerAdminUser = async (req, res, next) => {
  try {
    const { fullName, email, userName, password } = req.body;
    const cleanEmail = email.toLowerCase();
    const finalUserName = (userName || makeUserName(cleanEmail, fullName)).toLowerCase();

    const alreadyEmail = await User.findOne({ email: cleanEmail });
    if (alreadyEmail) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    const alreadyUserName = await User.findOne({ userName: finalUserName });
    if (alreadyUserName) {
      return res.status(400).json({
        success: false,
        message: "Username already exists",
      });
    }

    const newAdmin = new User({
      fullName,
      email: cleanEmail,
      userName: finalUserName,
      password,
      role: "admin",
      status: "active",
    });

    await newAdmin.save();
    newAdmin.createdBy = newAdmin._id;
    newAdmin.updatedBy = newAdmin._id;
    await newAdmin.save();

    const loginResponse = await createLoginResponse(newAdmin);

    res.status(201).json({
      success: true,
      message: "Admin account created successfully",
      data: loginResponse,
    });
  } catch (error) {
    next(error);
  }
};

export const loginUser = async (req, res, next) => {
  try {
    const { loginValue, password } = req.body;

    const user = await findUserForLogin(loginValue);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.isDeleted || user.status !== "active") {
      return res.status(403).json({
        success: false,
        message: "Your account is inactive",
      });
    }

    const isPasswordMatched = await user.matchPassword(password);

    if (!isPasswordMatched) {
      return res.status(401).json({
        success: false,
        message: "Password is not correct",
      });
    }

    const loginResponse = await createLoginResponse(user);

    res.status(200).json({
      success: true,
      message: "Login successful",
      data: loginResponse,
    });
  } catch (error) {
    next(error);
  }
};

export const getLoggedInUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id)
      .select("-password")
      .populate("createdBy", "fullName email userName role")
      .populate("updatedBy", "fullName email userName role");

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

export const refreshUserToken = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    const refreshResponse = await refreshLoginSession(refreshToken);

    res.status(200).json({
      success: true,
      message: "Token refreshed successfully",
      data: refreshResponse,
    });
  } catch (error) {
    res.status(401);
    next(error);
  }
};

export const logoutUser = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    await logoutSession(refreshToken);

    res.status(200).json({
      success: true,
      message: "Logout successful",
    });
  } catch (error) {
    next(error);
  }
};
