import { createUser, verifyUserEmail, checkUserByEmail, checkUserById, findUserByEmail } from "../../models/user/user.js";
import { comparePassword, hashPassword } from "../../lib/hash.js";
import { createAccessToken, createUserEmailVerifyToken, verifyUserEmailToken } from "../../lib/jwt.js";
import { appUrl } from "../../lib/helper.js";
import { userEmailVerificationMail } from "../../lib/sendMail.js";

export const registerHandler = async (req, res) => {
    try {
        console.log("Reached auth controller");

        const { email, password, userName } = req.body;

        const userEmail = email.toLowerCase().trim();

        const userExists = await checkUserByEmail(userEmail);
        console.log("userExists: ", userExists);
        if (userExists) {
            return res.status(409).json({
                message: "User Already Exists"
            });
        }

        const hashedPassword = await hashPassword(password);
        console.log("hashedPassword: ", hashedPassword);
        const user = await createUser(userEmail, hashedPassword, userName);
        console.log("Create user: ", user);
        const verifyToken = createUserEmailVerifyToken(user.id);
        console.log("verifyToken: ", verifyToken);

        const appURL = appUrl();
        console.log("appURL: ", appURL);
        const verifyURL = `${appURL}/auth/verify-email?token=${verifyToken}`;
        console.log("verifyURL: ", verifyURL);


        return res.status(201).json({
            message: "User Registered Successfully",
            user: {
                id: user.id,
                email: user.email,
                userName: user.userName,
                role: user.role,
                isEmailVerified: user.isEmailVerified,
                token: verifyToken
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
    // console.log("verifyUserEmailHandler controller", req.body);
    try {
        const token = req.body.token;
        console.log("token: ", token);

        if (!token) {
            return res.status(400).json({
                message: "Verification token is missing"
            });
        }
        const tokenDecoded = verifyUserEmailToken(token);
        console.log("decoded: ", tokenDecoded)

        if (!tokenDecoded) {
            return res.status(400).json({
                message: "Invalid or expired token"
            });
        }

        const userId = tokenDecoded.userId;
        const userExists = await checkUserById(userId);
        console.log("userExists: ", userExists);
        if(!userExists) {
            return res.status(200).json({
                message: "User Not Found"
            });
        }

        const isEmailVerified = await verifyUserEmail(userId);
        console.log("isEmailVerified: ", isEmailVerified);
        if(!isEmailVerified){
            return res.status(200).json({
                message: "Something Went Wrong While Verifing The User Email"
            });
        }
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

export const loginHandler = async (req, res) => {

   const { email: userEmail, password: userPassword } = req.body;
    
    if(!userEmail || !userPassword){
        res.status(400).json({
            message: "Email and password are required"
        });
    }

    const user = await findUserByEmail(userEmail);
    if(!user){
        res.status(400).json({
            message: "User Not Found for this email"
        })
    }

    const isPassCorrect = await comparePassword(userPassword, user.password);
    if(!isPassCorrect){
        res.status(400).json({
            message: "Invalid Password"
        })
    }

    const accessToken = await createAccessToken({userID: user._id, userRole: user.role, userTokenNo: user.tokenVersion});

    return res.status(200).json({
        message: "Login successful",
        user: {
            id: user._id,
            email: user.email
        }
    });


}