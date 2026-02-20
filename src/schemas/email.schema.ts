import { z } from "zod";

export const emailRequestSchema = z.object({
  toEmail: z.string().email(),
  subject: z.string().min(1),
  message: z.string().min(1),
});

export type EmailRequest = z.infer<typeof emailRequestSchema>;
