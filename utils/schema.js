import { z } from "zod";

const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

export const registrationSchema = z.object({
  name: z.string().nonempty("Name is required."),
  email: z.email("Please enter a valid email address."),
  password: z.string().regex(
    strongPasswordRegex,
    "Password must be at least 8 characters long and include uppercase, lowercase, and a number."
  ),
});

export const loginSchema = z.object({
  email: z.email("Please enter a valid email address."),
  password: z.string().nonempty("Password is required."),
});

export const profileUpdateSchema = z.object({
  name: z.string().nonempty("Name is required."),
  email: z.email("Please enter a valid email address."),
});
