export const cropCategories = [
  "grains",
  "roots-tubers",
  "legumes",
  "oilseeds",
  "fruit-vegetables",
] as const;

export type CropCategory = (typeof cropCategories)[number];

export const units = ["kg", "tonne", "lb", "bag", "crate"] as const;
export type Unit = (typeof units)[number];

export const currencies = ["USD", "EUR", "GBP", "KES", "NGN", "ZAR", "INR", "BRL"] as const;
export type Currency = (typeof currencies)[number];

export const requestStatuses = ["draft", "open", "paused", "fulfilled", "closed"] as const;
export type RequestStatus = (typeof requestStatuses)[number];

export const orderStatuses = [
  "pending",
  "accepted",
  "preparing",
  "dispatched",
  "delivered",
  "completed",
  "cancelled",
] as const;
export type OrderStatus = (typeof orderStatuses)[number];

export const verificationLabels = [
  "unverified",
  "contact-checked",
  "documents-reviewed",
  "site-reference-checked",
] as const;
export type VerificationLabel = (typeof verificationLabels)[number];

export type AvailabilityStatus = "available" | "upcoming" | "limited" | "unavailable";

export interface SourcingRequest {
  id: string;
  status: RequestStatus;
  crop: string;
  category: CropCategory;
  quantity: number;
  unit: Unit;
  grade: string;
  country: string;
  region: string;
  deliveryLocation: string;
  requiredDate: string;
  targetPrice?: number;
  currency?: Currency;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CropListing {
  id: string;
  crop: string;
  category: CropCategory;
  estimatedQuantity: number;
  unit: Unit;
  availability: AvailabilityStatus;
  harvestStart?: string;
  harvestEnd?: string;
  grade?: string;
  notes?: string;
  updatedAt: string;
}

export interface SupplierProfile {
  id: string;
  businessName: string;
  contactName: string;
  contactEmail: string;
  contactPhone?: string;
  country: string;
  region: string;
  supplierType: "farmer" | "cooperative" | "aggregator";
  about?: string;
  photoNames: string[];
  verification: VerificationLabel;
  verificationScope?: string;
  verificationReviewer?: string;
  verificationDate?: string;
  updatedAt: string;
}

export interface Quote {
  id: string;
  requestId: string;
  supplierId: string;
  offeredQuantity: number;
  unit: Unit;
  unitPrice: number;
  currency: Currency;
  quality: string;
  deliveryEstimate: string;
  validityDate: string;
  terms: string;
  status: "submitted" | "accepted" | "declined";
  createdAt: string;
}

export interface OrderEvent {
  status: OrderStatus;
  at: string;
  note?: string;
}

export interface AgreedTerms {
  crop: string;
  quantity: number;
  unit: Unit;
  unitPrice: number;
  currency: Currency;
  quality: string;
  deliveryEstimate: string;
  validityDate: string;
  terms: string;
  deliveryLocation: string;
  requiredDate: string;
}

export interface Order {
  id: string;
  requestId: string;
  quoteId: string;
  supplierId: string;
  status: OrderStatus;
  agreedTerms: AgreedTerms;
  history: OrderEvent[];
  paymentNotes?: string;
  transportNotes?: string;
  receiptConfirmed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface IssueReport {
  id: string;
  subject: string;
  details: string;
  relatedOrderId?: string;
  createdAt: string;
}

export interface ActivityItem {
  id: string;
  message: string;
  at: string;
}

export interface ContactEnquiry {
  id: string;
  name: string;
  email: string;
  organisation: string;
  enquiryType: string;
  message: string;
  createdAt: string;
}

export interface NotificationPreferences {
  requestUpdates: boolean;
  quoteUpdates: boolean;
  orderUpdates: boolean;
}

export interface WorkspaceState {
  requests: SourcingRequest[];
  supplierProfile: SupplierProfile | null;
  listings: CropListing[];
  quotes: Quote[];
  orders: Order[];
  reports: IssueReport[];
  activity: ActivityItem[];
  enquiries: ContactEnquiry[];
  notifications: NotificationPreferences;
}
