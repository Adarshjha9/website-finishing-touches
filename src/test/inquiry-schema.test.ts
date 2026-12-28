import { describe, expect, it } from "vitest";

import {
  getEmailHref,
  getGoogleReviewHref,
  getInstagramHref,
  getPhoneHref,
  getWhatsAppHref,
  inquiryServiceOptions,
  reviewCards,
  services,
} from "@/config/siteConfig";
import { inquirySchema } from "@/lib/inquiry-schema";

describe("K.K interior website details", () => {
  it("keeps all twelve services and fourteen enquiry options", () => {
    expect(services).toHaveLength(12);
    expect(inquiryServiceOptions).toHaveLength(14);
  });

  it("keeps exactly two review cards for the supplied two-review count", () => {
    expect(reviewCards).toHaveLength(2);
  });

  it("does not invent contact links when the business has not supplied them", () => {
    expect(getPhoneHref()).toBeNull();
    expect(getWhatsAppHref("Hello")).toBeNull();
    expect(getEmailHref("Subject", "Body")).toBeNull();
    expect(getInstagramHref()).toBeNull();
    expect(getGoogleReviewHref()).toBeNull();
  });

  it("accepts a complete enquiry with a valid phone number", () => {
    const result = inquirySchema.safeParse({
      fullName: "Aarav Sharma",
      phoneNumber: "+91 98765 43210",
      service: "Kitchen design",
      propertyType: "2BHK",
      message: "Please arrange a site visit.",
    });

    expect(result.success).toBe(true);
  });

  it("rejects malformed or too-short phone numbers", () => {
    const result = inquirySchema.safeParse({
      fullName: "Aarav Sharma",
      phoneNumber: "12345abc",
      service: "Kitchen design",
      propertyType: "2BHK",
      message: "",
    });

    expect(result.success).toBe(false);
  });
});
