import User from "../models/User.js";
import { makeRandomPassword, makeUserName } from "../utils/userHelper.js";

const buildSearchQuery = (search) => {
  if (!search) {
    return {};
  }

  return {
    $or: [
      { fullName: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
      { userName: { $regex: search, $options: "i" } },
    ],
  };
};

export const getUserList = async ({ loggedInUser, page, limit, search, role, status }) => {
  const pageNumber = Number(page) || 1;
  const limitNumber = Number(limit) || 10;
  const skipNumber = (pageNumber - 1) * limitNumber;

  const query = {
    isDeleted: false,
    ...buildSearchQuery(search),
  };

  if (role) {
    query.role = role;
  }

  if (status) {
    query.status = status;
  }

  if (loggedInUser.role === "manager") {
    query.role = role ? role : { $ne: "admin" };
    if (role === "admin") {
      query.role = "__no_match__";
    }
  }

  const users = await User.find(query)
    .select("-password")
    .sort({ createdAt: -1 })
    .skip(skipNumber)
    .limit(limitNumber);

  const totalUsers = await User.countDocuments(query);

  return {
    users,
    pagination: {
      currentPage: pageNumber,
      totalPages: Math.ceil(totalUsers / limitNumber) || 1,
      totalUsers,
      pageSize: limitNumber,
    },
  };
};

export const makeNewUserData = async (bodyData, loggedInUser) => {
  const finalPassword = bodyData.password || makeRandomPassword();
  const finalUserName = (bodyData.userName || makeUserName(bodyData.email, bodyData.fullName)).toLowerCase();

  const newUser = new User({
    fullName: bodyData.fullName,
    email: bodyData.email.toLowerCase(),
    userName: finalUserName,
    password: finalPassword,
    role: bodyData.role || "user",
    status: bodyData.status || "active",
    createdBy: loggedInUser._id,
    updatedBy: loggedInUser._id,
  });

  await newUser.save();

  return {
    user: newUser.toJSON(),
    generatedPassword: bodyData.password ? null : finalPassword,
  };
};

export const getFullUserDetails = async (userId) => {
  return User.findById(userId)
    .select("-password")
    .populate("createdBy", "fullName email userName role")
    .populate("updatedBy", "fullName email userName role");
};
