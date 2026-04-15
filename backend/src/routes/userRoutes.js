import express from "express";
import {
  createUser,
  deleteUser,
  getUserById,
  getUsers,
  updateUser,
} from "../controllers/userController.js";
import authMiddleware from "../middlewares/authMiddleware.js";
import roleMiddleware from "../middlewares/roleMiddleware.js";
import validateMiddleware from "../middlewares/validateMiddleware.js";
import { createUserValidation, updateUserValidation } from "../validations/userValidation.js";

const router = express.Router();

router.use(authMiddleware);

router.get("/", roleMiddleware("admin", "manager"), getUsers);
router.post("/", roleMiddleware("admin"), createUserValidation, validateMiddleware, createUser);
router.get("/:id", getUserById);
router.put("/:id", updateUserValidation, validateMiddleware, updateUser);
router.delete("/:id", roleMiddleware("admin"), deleteUser);

export default router;
