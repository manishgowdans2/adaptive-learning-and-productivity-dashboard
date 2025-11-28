// adding validation schema for signup form using zod

import { z } from "zod";

export const signupSchema = z.object({
    firstname: z.string()
        .min(3, "First Name must be at least 3 characters long"),
    lastname: z.string()
        .min(3, "Last Name must be at least 3 characters long"),
    email: z.email("Invalid email address"),
    password: z.string()
        .min(6, "Password must be at least 6 characters long")
});

export type SignupFormData = z.infer<typeof signupSchema>;