import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import validateMiddleware from "../middlewares/validateMiddleware.js";
import {
  getLoggedInUser,
  loginUser,
  logoutUser,
  registerAdminUser,
  refreshUserToken,
} from "../controllers/authController.js";
import {
  adminSignupValidation,
  loginValidation,
  refreshValidation,
} from "../validations/authValidation.js";

const router = express.Router();

router.post("/signup-admin", adminSignupValidation, validateMiddleware, registerAdminUser);
router.post("/login", loginValidation, validateMiddleware, loginUser);
router.post("/refresh", refreshValidation, validateMiddleware, refreshUserToken);
router.post("/logout", refreshValidation, validateMiddleware, logoutUser);
router.get("/me", authMiddleware, getLoggedInUser);

export default router;
