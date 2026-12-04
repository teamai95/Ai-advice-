import { z } from "zod";
import { serviceOptions } from "./site";

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  email: z.string().trim().email("Please enter a valid email"),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  subject: z.enum(serviceOptions, { message: "Please choose a service" }),
  message: z.string().trim().min(10, "Tell us a little more (10+ characters)").max(4000),
  /** Honeypot: real users never fill this in. */
  website: z.string().max(0).optional().or(z.literal("")),
  /** Cloudflare Turnstile token. */
  turnstileToken: z.string().optional(),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
