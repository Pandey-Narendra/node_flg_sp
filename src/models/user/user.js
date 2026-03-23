import { User } from "../../schema/user/user.js";

export const checkUser = async (userEmail) => {
    const existingUser = await User.findOne({ email: userEmail });
    return !!existingUser;
};

export const createUser = async (email, password, userName) => {
    const user = await User.create({
        email,
        password,
        userName: userName ?? undefined,
        role: "user",
        isEmailVerified: false,
        twoFactorEnabled: false
    });

    return user;
};

export const verifyUserEmail = async (userId) => {
    const user = await User.findById(userId);

    if (!user) {
        throw new Error("USER_NOT_FOUND");
    }

    user.isEmailVerified = true;
    await user.save();

    return user;
};