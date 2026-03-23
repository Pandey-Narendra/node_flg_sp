import { Schema, model } from "mongoose";

console.log("Reached schema");
const userSchema = new Schema(
  {
    email: {
		type: String,
		required: true,
		unique: true,
		lowercase: true,
		trim: true
    },

    password: {
		type: String,
		required: true,
		minlength: 6
    },

    userName: {
		type: String,
		trim: true
    },

    role: {
		type: String,
		enum: ["user", "admin"],
		default: "user"
    },

    isEmailVerified: {
		type: Boolean,
		default: false
    },

    twoFactorEnabled: {
		type: Boolean,
		default: false
    },

    twoFactorSecret: {
		type: String	
    },

    tokenVersion: {
		type: Number,
		default: 0
    },

    resetPasswordToken: {
    	type: String
    },

    resetPasswordExpires: {
    	type: Date
    }
  },
  { timestamps: true }
);

export const User = model("User", userSchema);