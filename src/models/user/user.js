import { User } from "../../schema/user/user.js";

export const checkUserByEmail = async (email) => {
    return !!(await User.findOne({ email }));
};

export const checkUserById = async (id) => {
    return !!(await User.findById(id));
};

export const findUserByEmail = async (userEmail) => {
    return await User.findOne({email: userEmail})
}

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

    if(user.isEmailVerified === true){
        throw new Error("User_Already_Verified");
        return   
    }

    user.isEmailVerified = true;
    await user.save();

    return user;
};