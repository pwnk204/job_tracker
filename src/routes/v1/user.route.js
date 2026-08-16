import express from "express";
import { UserController } from "../../controllers/index.js";
import { AuthMiddleware } from "../../middlewares/index.js";
import { UserValidator } from "../../validators/index.js";
import { ValidateMiddleware } from "../../middlewares/index.js";

const router = express.Router();



router.get(
  "/profile",
  AuthMiddleware.verifyUser,
  UserController.getUserProfile,
);
router.put(
  "/profile",
  AuthMiddleware.verifyUser,
  ValidateMiddleware(UserValidator.updateProfileSchema),
  UserController.updateUserProfile,
);

export default router;
