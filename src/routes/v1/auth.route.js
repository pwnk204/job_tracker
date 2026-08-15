import express from "express";
import { AuthController } from "../../controllers/index.js";
import { ValidateMiddleware } from "../../middlewares/index.js";
import { AuthValidator } from "../../validators/index.js";


const router = express.Router();

router.post('/register', ValidateMiddleware(AuthValidator.registerSchema), AuthController.register);
router.post('/login', ValidateMiddleware(AuthValidator.loginSchema), AuthController.login);


export default router