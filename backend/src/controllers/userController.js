import User from "../models/User.js";
import { getFullUserDetails, getUserList, makeNewUserData } from "../services/userService.js";
import { makeUserName } from "../utils/userHelper.js";

const checkUserAccess = (loggedInUser, targetUser) => {
  if (loggedInUser.role === "admin") {
    return true;
  }

  if (loggedInUser.role === "manager") {
    return targetUser.role !== "admin";
  }

  return String(loggedInUser._id) === String(targetUser._id);
};

export const getUsers = async (req, res, next) => {
  try {
    const data = await getUserList({
      loggedInUser: req.user,
      page: req.query.page,
      limit: req.query.limit,
      search: req.query.search,
      role: req.query.role,
      status: req.query.status,
    });

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const createUser = async (req, res, next) => {
  try {
    if (req.body.role === "admin") {
      return res.status(400).json({
        success: false,
        message: "Admin account cannot be created from dashboard signup",
      });
    }

    const alreadyEmail = await User.findOne({ email: req.body.email.toLowerCase() });
    if (alreadyEmail) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }

    const finalUserName = (req.body.userName || makeUserName(req.body.email, req.body.fullName)).toLowerCase();
    const alreadyUserName = await User.findOne({ userName: finalUserName });
    if (alreadyUserName) {
      return res.status(400).json({
        success: false,
        message: "Username already exists",
      });
    }

    const userResponse = await makeNewUserData(req.body, req.user);

    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: userResponse,
    });
  } catch (error) {
    next(error);
  }
};

export const getUserById = async (req, res, next) => {
  try {
    const user = await getFullUserDetails(req.params.id);

    if (!user || user.isDeleted) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (!checkUserAccess(req.user, user)) {
      return res.status(403).json({
        success: false,
        message: "You do not have permission to view this user",
      });
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

export const updateUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user || user.isDeleted) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (!checkUserAccess(req.user, user)) {
      return res.status(403).json({
        success: false,
        message: "You do not have permission to update this user",
      });
    }

    if (req.user.role === "user") {
      if (req.body.fullName) {
        user.fullName = req.body.fullName;
      }
      if (req.body.password) {
        user.password = req.body.password;
      }
    } else {
      if (req.body.fullName) {
        user.fullName = req.body.fullName;
      }

      if (req.body.email && req.body.email.toLowerCase() !== user.email) {
        const emailUser = await User.findOne({ email: req.body.email.toLowerCase() });
        if (emailUser) {
          return res.status(400).json({
            success: false,
            message: "Email already exists",
          });
        }
        user.email = req.body.email.toLowerCase();
      }

      if (req.body.userName) {
        const cleanUserName = req.body.userName.toLowerCase();
        if (cleanUserName !== user.userName) {
          const userNameUser = await User.findOne({ userName: cleanUserName });
          if (userNameUser) {
            return res.status(400).json({
              success: false,
              message: "Username already exists",
            });
          }
        }
        user.userName = cleanUserName;
      }

      if (req.body.password) {
        user.password = req.body.password;
      }

      if (req.user.role === "admin") {
        if (req.body.role) {
          user.role = req.body.role;
        }
        if (req.body.status) {
          user.status = req.body.status;
        }
      }

      if (req.user.role === "manager" && req.body.status) {
        user.status = req.body.status;
      }
    }

    user.updatedBy = req.user._id;

    await user.save();

    const updatedUser = await getFullUserDetails(user._id);

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: updatedUser,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user || user.isDeleted) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (String(req.user._id) === String(user._id)) {
      return res.status(400).json({
        success: false,
        message: "You cannot delete your own account",
      });
    }

    user.status = "inactive";
    user.isDeleted = true;
    user.updatedBy = req.user._id;
    await user.save();

    res.status(200).json({
      success: true,
      message: "User deactivated successfully",
    });
  } catch (error) {
    next(error);
  }
};
