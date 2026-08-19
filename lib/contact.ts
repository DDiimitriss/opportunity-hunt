import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().email().max(200),
  message: z.string().trim().min(10).max(2000),
  // Honeypot: real users never see or fill this field. Any non-empty
  // value marks the submission as a bot.
  website: z.string().max(0),
});

export type ContactInput = z.infer<typeof contactSchema>;
