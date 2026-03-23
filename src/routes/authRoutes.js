import express from "express";

import { registerHandler } from "../controllers/auth/authController.js";
import { validate } from "../middleware/validate.js";
import { validateRegisterRequest } from "../validation/user/user.js";

const authRoutes = express.Router();

authRoutes.post(
    "/register", 
    validate(validateRegisterRequest), 
    registerHandler
);

export default authRoutes;