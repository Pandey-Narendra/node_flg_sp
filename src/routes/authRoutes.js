import express from "express";

import { registerHandler, verifyUserEmailHandler, loginHandler } from "../controllers/auth/authController.js";
import { validate } from "../middleware/validate.js";
import { validateRegisterRequest } from "../validation/user/user.js";

const authRoutes = express.Router();

authRoutes.post(
    "/register", 
    validate(validateRegisterRequest), 
    registerHandler
);

// console.log("verifyUserEmailHandler route");
authRoutes.post(
    "/verify", 
    verifyUserEmailHandler
);

authRoutes.post(
    "/login", 
    loginHandler
);

export default authRoutes;