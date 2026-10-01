import { z } from "zod";

export const contactSchema = z
  .object({
    name: z.string().trim().min(2).max(100),
    email: z.string().email().max(200),
    message: z.string().trim().min(10).max(2000).optional(),
    // Honeypot: real users never see or fill this field. Any non-empty
    // value marks the submission as a bot.
    website: z.string().max(0),
    // Engine Room "Send to the engine" extension: which service was
    // requested, and the brief text used in place of `message` there.
    service: z.enum(["find", "research", "create"]).optional(),
    brief: z.string().trim().min(10).max(2000).optional(),
    // "Sharpen your brief" — optional, one-line answers to the 7 prompts.
    what: z.string().trim().max(300).optional(),
    who: z.string().trim().max(300).optional(),
    where: z.string().trim().max(300).optional(),
    terms: z.string().trim().max(300).optional(),
    musthave: z.string().trim().max(300).optional(),
    exclude: z.string().trim().max(300).optional(),
    tried: z.string().trim().max(300).optional(),
  })
  .refine((data) => !!data.message || !!data.brief, {
    message: "Message is required.",
    path: ["message"],
  });

export type ContactInput = z.infer<typeof contactSchema>;
