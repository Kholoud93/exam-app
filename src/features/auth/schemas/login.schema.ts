import { z } from "zod";

export const loginSchema = z.object({
    username: z.string().min(1, { message: " your Username is required" }),

password: z.string().min(1, { message: " your Password is required" }),

});


