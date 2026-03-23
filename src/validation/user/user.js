import { z } from "zod";

console.log("reached zod");

export const validateRegisterRequest = z.object({
	email: z.string().email("Invalid email"),
	password: z.string().min(6, "Password must be at least 6 characters"),
	userName: z.string().optional()
});