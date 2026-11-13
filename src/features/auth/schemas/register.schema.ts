import { z } from "zod";

export const registerSchema = z.object({
    email: z.string().min(1, { message: "Email is required" }).pipe(z.email({ message: "Invalid email address" })),

});


export const otpSchema = z.object({
    code:
        z.string().min(1, { message: "Code is required" })
    .length(6, { message: "Code must be 6 digits" })
            .regex(/^\d{6}$/, { message: "Code must contain only numbers" }),
});
