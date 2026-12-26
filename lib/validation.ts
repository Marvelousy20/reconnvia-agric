import { z } from "zod";
import { cropCategories, currencies, units } from "@/lib/domain/types";

export const enquiryTypeLabels = {
  sourcing: "Sourcing produce",
  supplying: "Supplying produce",
  platform: "Using Reconnvia",
  privacy: "Privacy enquiry",
  other: "Other",
} as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name").max(120, "Use 120 characters or fewer"),
  email: z.email("Enter a valid business email").max(254, "Enter a valid business email"),
  organisation: z
    .string()
    .trim()
    .min(2, "Enter your organisation")
    .max(160, "Use 160 characters or fewer"),
  enquiryType: z
    .string()
    .refine((value) => Object.hasOwn(enquiryTypeLabels, value), "Select an enquiry type"),
  message: z
    .string()
    .trim()
    .min(20, "Write at least 20 characters")
    .max(5000, "Use 5,000 characters or fewer"),
  // Hidden from people. Automated submissions tend to fill it in.
  leaveBlank: z.string().max(500).optional(),
});

export type ContactValues = z.infer<typeof contactSchema>;

export const requestSchema = z.object({
  crop: z.string().trim().min(2, "Enter the crop"),
  category: z.enum(cropCategories),
  quantity: z.coerce.number().positive("Enter a quantity greater than zero"),
  unit: z.enum(units),
  grade: z.string().trim().min(2, "Describe the grade or specification"),
  country: z.string().min(1, "Select a country"),
  region: z.string().trim().min(2, "Enter a region"),
  deliveryLocation: z.string().trim().min(2, "Enter the delivery location"),
  requiredDate: z.string().min(1, "Select the required date"),
  targetPrice: z.union([z.coerce.number().positive(), z.nan(), z.literal("")]).optional(),
  currency: z.enum(currencies).optional(),
  notes: z.string().optional(),
});

export type RequestValues = z.input<typeof requestSchema>;
export type RequestOutput = z.output<typeof requestSchema>;

export const profileSchema = z.object({
  businessName: z.string().trim().min(2, "Enter the business name"),
  contactName: z.string().trim().min(2, "Enter a contact name"),
  contactEmail: z.email("Enter a valid contact email"),
  contactPhone: z.string().optional(),
  country: z.string().min(1, "Select a country"),
  region: z.string().trim().min(2, "Enter a region"),
  supplierType: z.enum(["farmer", "cooperative", "aggregator"]),
  about: z.string().optional(),
});

export type ProfileValues = z.infer<typeof profileSchema>;

export const listingSchema = z.object({
  crop: z.string().trim().min(2, "Enter the crop"),
  category: z.enum(cropCategories),
  estimatedQuantity: z.coerce.number().positive("Enter an estimated quantity"),
  unit: z.enum(units),
  availability: z.enum(["available", "upcoming", "limited", "unavailable"]),
  harvestStart: z.string().optional(),
  harvestEnd: z.string().optional(),
  grade: z.string().optional(),
  notes: z.string().optional(),
});

export type ListingValues = z.input<typeof listingSchema>;
export type ListingOutput = z.output<typeof listingSchema>;

export const quoteSchema = z.object({
  requestId: z.string().min(1, "Select a request"),
  offeredQuantity: z.coerce.number().positive("Enter the offered quantity"),
  unit: z.enum(units),
  unitPrice: z.coerce.number().positive("Enter a unit price"),
  currency: z.enum(currencies),
  quality: z.string().trim().min(2, "Describe the quality offered"),
  deliveryEstimate: z.string().trim().min(2, "Enter a delivery estimate"),
  validityDate: z.string().min(1, "Select a validity date"),
  terms: z.string().trim().min(8, "Describe the commercial terms"),
});

export type QuoteValues = z.input<typeof quoteSchema>;
export type QuoteOutput = z.output<typeof quoteSchema>;

export const reportSchema = z.object({
  subject: z.string().trim().min(4, "Enter a subject"),
  details: z.string().trim().min(20, "Describe the issue in at least 20 characters"),
  relatedOrderId: z.string().optional(),
});

export type ReportValues = z.infer<typeof reportSchema>;

export const signInSchema = z.object({
  role: z.enum(["buyer", "supplier"]),
  email: z.email("Enter a valid email"),
  password: z.string().min(8, "Enter at least 8 characters"),
});

export type SignInValues = z.infer<typeof signInSchema>;
