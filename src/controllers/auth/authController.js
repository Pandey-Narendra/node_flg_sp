import { createUser, checkUser, verifyUserEmail } from "../../models/user/user.js";
import { hashPassword } from "../../lib/hash.js";
import { createUserEmailToken, verifyUserEmailToken } from "../../lib/jwt.js";
import { appUrl } from "../../lib/helper.js";
import { userEmailVerificationMail } from "../../lib/sendMail.js";

export const registerHandler = async (req, res) => {
    try {
        console.log("Reached auth controller");

        const { email, password, userName } = req.body;

        const userEmail = email.toLowerCase().trim();

        const userExists = await checkUser(userEmail);

        if (userExists) {
            return res.status(409).json({
                message: "User Already Exists"
            });
        }

        const hashedPassword = await hashPassword(password);

        const user = await createUser(userEmail, hashedPassword, userName);

        const verifyToken = createUserEmailToken(user.id);

        const appURL = appUrl();
        const verifyURL = `${appURL}/auth/verify-email?token=${verifyToken}`;

        await userEmailVerificationMail(
            userEmail,
            "Verify Your Email",
            `
            <p>Please verify your email by clicking this link:</p>
            <p><a href="${verifyURL}">${verifyURL}</a></p>
            `
        );

        return res.status(201).json({
            message: "User Registered Successfully",
            user: {
                id: user.id,
                email: user.email,
                userName: user.userName,
                role: user.role,
                isEmailVerified: user.isEmailVerified
            }
        });

    } catch (err) {
        console.error("Register Error:", err);

        if (err.message === "EMAIL_SEND_FAILED") {
            return res.status(500).json({
                message: "User created but email failed to send"
            });
        }

        return res.status(500).json({
            message: err.message || "Internal Server Error"
        });
    }
};

export const verifyUserEmailHandler = async (req, res) => {
    try {
        const token = req.query.token;

        if (!token) {
            return res.status(400).json({
                message: "Verification token is missing"
            });
        }

        const decoded = verifyUserEmailToken(token);

        if (!decoded) {
            return res.status(400).json({
                message: "Invalid or expired token"
            });
        }

        await verifyUserEmail(decoded.userId);

        return res.status(200).json({
            message: "Email verified successfully"
        });

    } catch (err) {
        console.error("Verify Email Error:", err);

        if (err.message === "USER_NOT_FOUND") {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(500).json({
            message: "Internal Server Error"
        });
    }
};