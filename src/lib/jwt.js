import jwt from "jsonwebtoken";

export const createUserEmailVerifyToken = (userId) => {
    return jwt.sign(
        { userId },
        process.env.JWT_ACCESS_SECRET,
        { expiresIn: "1d" }
    );
};

export const verifyUserEmailToken = (token) => {
    try {
        return jwt.verify(token, process.env.JWT_ACCESS_SECRET);
    } catch (err) {
        return null; 
    }
};