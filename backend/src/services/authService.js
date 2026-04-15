import jwt from "jsonwebtoken";
import RefreshToken from "../models/RefreshToken.js";
import User from "../models/User.js";
import { getRefreshExpiryDate } from "../utils/userHelper.js";
import { generateAccessToken, generateRefreshToken } from "../utils/tokenHelper.js";

export const findUserForLogin = async (loginValue) => {
  const cleanValue = loginValue.trim().toLowerCase();

  return User.findOne({
    $or: [{ email: cleanValue }, { userName: cleanValue }],
    isDeleted: false,
  });
};

export const saveRefreshToken = async (userId, token) => {
  await RefreshToken.create({
    userId,
    token,
    expiresAt: getRefreshExpiryDate(),
  });
};

export const createLoginResponse = async (user) => {
  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  await saveRefreshToken(user._id, refreshToken);

  return {
    accessToken,
    refreshToken,
    user: user.toJSON(),
  };
};

export const refreshLoginSession = async (oldRefreshToken) => {
  const savedToken = await RefreshToken.findOne({ token: oldRefreshToken });

  if (!savedToken) {
    throw new Error("Refresh token is invalid");
  }

  const decodedData = jwt.verify(oldRefreshToken, process.env.JWT_REFRESH_SECRET);
  const user = await User.findById(decodedData.userId);

  if (!user || user.isDeleted || user.status !== "active") {
    throw new Error("User is not active");
  }

  await RefreshToken.deleteOne({ _id: savedToken._id });

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  await saveRefreshToken(user._id, refreshToken);

  return {
    accessToken,
    refreshToken,
    user: user.toJSON(),
  };
};

export const logoutSession = async (refreshToken) => {
  await RefreshToken.deleteOne({ token: refreshToken });
};
