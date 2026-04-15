import { body } from "express-validator";

export const createUserValidation = [
  body("fullName").trim().notEmpty().withMessage("Full name is required"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("userName")
    .optional({ values: "falsy" })
    .trim()
    .isLength({ min: 3 })
    .withMessage("Username must be at least 3 characters"),
  body("role").optional().isIn(["admin", "manager", "user"]).withMessage("Role is invalid"),
  body("status").optional().isIn(["active", "inactive"]).withMessage("Status is invalid"),
  body("password")
    .optional({ values: "falsy" })
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
];

export const updateUserValidation = [
  body("fullName").optional().trim().notEmpty().withMessage("Full name cannot be empty"),
  body("email").optional().isEmail().withMessage("Valid email is required"),
  body("userName")
    .optional({ values: "falsy" })
    .trim()
    .isLength({ min: 3 })
    .withMessage("Username must be at least 3 characters"),
  body("role").optional().isIn(["admin", "manager", "user"]).withMessage("Role is invalid"),
  body("status").optional().isIn(["active", "inactive"]).withMessage("Status is invalid"),
  body("password")
    .optional({ values: "falsy" })
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters"),
];
