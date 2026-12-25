import type { CropCategory, Currency, Unit } from "@/lib/domain/types";

export const categoryLabels: Record<CropCategory, string> = {
  grains: "Grains",
  "roots-tubers": "Roots and tubers",
  legumes: "Legumes",
  oilseeds: "Oilseeds",
  "fruit-vegetables": "Fruits and vegetables",
};

export const categoryExamples: Record<CropCategory, string> = {
  grains: "Maize, rice, wheat, sorghum and millet",
  "roots-tubers": "Cassava, potato, yam and sweet potato",
  legumes: "Beans, lentils, chickpeas and cowpea",
  oilseeds: "Soybean, sunflower, groundnut and sesame",
  "fruit-vegetables": "Tomato, onion, citrus, banana and leafy greens",
};

export const unitLabels: Record<Unit, string> = {
  kg: "Kilograms (kg)",
  tonne: "Tonnes",
  lb: "Pounds (lb)",
  bag: "Bags",
  crate: "Crates",
};

export const currencyLabels: Record<Currency, string> = {
  USD: "USD — US dollar",
  EUR: "EUR — Euro",
  GBP: "GBP — British pound",
  KES: "KES — Kenyan shilling",
  NGN: "NGN — Nigerian naira",
  ZAR: "ZAR — South African rand",
  INR: "INR — Indian rupee",
  BRL: "BRL — Brazilian real",
};

export const countries = [
  "Argentina",
  "Brazil",
  "Canada",
  "Egypt",
  "Ethiopia",
  "France",
  "Germany",
  "Ghana",
  "India",
  "Indonesia",
  "Kenya",
  "Mexico",
  "Netherlands",
  "Nigeria",
  "South Africa",
  "Spain",
  "Tanzania",
  "Thailand",
  "Uganda",
  "United Kingdom",
  "United States",
  "Vietnam",
  "Other",
] as const;

export const requestStatusLabels = {
  draft: "Draft",
  open: "Open",
  paused: "Paused",
  fulfilled: "Fulfilled",
  closed: "Closed",
} as const;

export const orderStatusLabels = {
  pending: "Pending",
  accepted: "Accepted",
  preparing: "Preparing",
  dispatched: "Dispatched",
  delivered: "Delivered",
  completed: "Completed",
  cancelled: "Cancelled",
} as const;

export const quoteStatusLabels = {
  submitted: "Submitted",
  accepted: "Accepted",
  declined: "Declined",
} as const;

export const verificationLabels = {
  unverified: "Unverified",
  "contact-checked": "Contact checked",
  "documents-reviewed": "Business/cooperative documents reviewed",
  "site-reference-checked": "Site/reference checked",
} as const;

export const availabilityLabels = {
  available: "Available now",
  upcoming: "Upcoming harvest",
  limited: "Limited capacity",
  unavailable: "Unavailable",
} as const;

export const supplierTypeLabels = {
  farmer: "Farmer",
  cooperative: "Cooperative",
  aggregator: "Aggregator",
} as const;
