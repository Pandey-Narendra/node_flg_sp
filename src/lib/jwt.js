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


export const createAccessToken =async  (user) => {
    const {userID, userRole, userTokenNo} = user;
    return jwt.sign(
        {userID, userRole, userTokenNo},
        process.env.JWT_ACCESS_SECRET,
        {expiresIn: "30m"}
    );
}

export const verifyAccessToken = (token) => {
    try{
        return jwt.verify(token, process.env.JWT_ACCESS_SECRET);
    }catch(err){
        return null;
    }
}