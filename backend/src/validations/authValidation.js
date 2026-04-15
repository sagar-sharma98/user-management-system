import { body } from "express-validator";

export const loginValidation = [
  body("loginValue").trim().notEmpty().withMessage("Email or username is required"),
  body("password").trim().notEmpty().withMessage("Password is required"),
];

export const adminSignupValidation = [
  body("fullName").trim().notEmpty().withMessage("Full name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("userName")
    .optional({ values: "falsy" })
    .trim()
    .isLength({ min: 3 })
    .withMessage("Username must be at least 3 characters"),
  body("password")
    .trim()
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
];

export const refreshValidation = [
  body("refreshToken").trim().notEmpty().withMessage("Refresh token is required"),
];
