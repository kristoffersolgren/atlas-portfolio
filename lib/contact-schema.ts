import { z } from "zod";

/**
 * Single source of truth for contact-form validation — shared by the client
 * (react-hook-form resolver) and the server (API route) so the rules can never
 * drift between the two.
 */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name.")
    .max(80, "That name is a little too long."),
  email: z.email("Enter a valid email address."),
  message: z
    .string()
    .trim()
    .min(10, "A few more words — at least 10 characters.")
    .max(2000, "That message is too long (2000 characters max)."),
  /**
   * Honeypot: a hidden field real users never see or fill. Left permissive on
   * purpose — a filled value passes validation so the server can silently fake
   * success (see the API route) rather than returning an error that tips a bot
   * off that it was filtered.
   */
  company: z.string().optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
