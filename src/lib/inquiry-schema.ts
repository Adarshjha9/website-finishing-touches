import { z } from "zod";

import { inquiryServiceOptions, propertyTypeOptions } from "@/config/siteConfig";

export const inquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(90, "Name must be 90 characters or less."),
  phoneNumber: z
    .string()
    .trim()
    .min(10, "Enter a phone number with at least 10 digits.")
    .max(20, "Phone number is too long.")
    .regex(/^\+?[0-9][0-9\s()-]*$/, "Use digits and standard phone punctuation only.")
    .refine((value) => {
      const digits = value.replace(/\D/g, "");
      return digits.length >= 10 && digits.length <= 15;
    }, "Enter 10 to 15 digits, including your country code if needed."),
  service: z.enum(inquiryServiceOptions, { error: "Choose a service to discuss." }),
  propertyType: z.enum(propertyTypeOptions, { error: "Choose a property type." }),
  message: z.string().trim().max(800, "Message must be 800 characters or less."),
});

export type InquiryInput = z.infer<typeof inquirySchema>;