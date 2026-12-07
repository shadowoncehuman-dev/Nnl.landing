import { z } from "zod";

const email = z
  .string()
  .trim()
  .min(1, "Email is required.")
  .max(254, "That email is too long.")
  .email("Enter a valid email address.")
  .transform((value) => value.toLowerCase());

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(120, "That name is too long."),
  email,
  topic: z.enum(["courses", "test-series", "app", "support", "other"]),
  message: z
    .string()
    .trim()
    .min(10, "Please add a little more detail (10 characters minimum).")
    .max(4000, "Please keep your message under 4000 characters."),
  company: z.string().max(0).optional(),
});

export const waitlistSchema = z.object({
  email,
  goal: z.enum(["norcet", "nursing-officer", "pgimer", "sgpgi", "other"]).optional(),
  source: z.string().trim().max(60).optional(),
  company: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type WaitlistInput = z.infer<typeof waitlistSchema>;

export const contactTopics = [
  { value: "courses", label: "Courses" },
  { value: "test-series", label: "Test series" },
  { value: "app", label: "Android app" },
  { value: "support", label: "Student support" },
  { value: "other", label: "Something else" },
] as const;

export const examGoals = [
  { value: "norcet", label: "NORCET" },
  { value: "nursing-officer", label: "Nursing Officer" },
  { value: "pgimer", label: "PGIMER" },
  { value: "sgpgi", label: "SGPGI" },
  { value: "other", label: "Still deciding" },
] as const;
