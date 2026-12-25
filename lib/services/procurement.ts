import type {
  CropListing,
  Order,
  Quote,
  SourcingRequest,
  SupplierProfile,
} from "@/lib/domain/types";

export interface ProcurementService {
  listRequests(): Promise<SourcingRequest[]>;
  saveRequest(request: SourcingRequest): Promise<SourcingRequest>;
  listSuppliers(): Promise<SupplierProfile[]>;
  saveProfile(profile: SupplierProfile): Promise<SupplierProfile>;
  listListings(): Promise<CropListing[]>;
  listQuotes(requestId: string): Promise<Quote[]>;
  saveQuote(quote: Quote): Promise<Quote>;
  listOrders(): Promise<Order[]>;
}

export const procurementServiceNotes =
  "Typed service interface reserved for later backend integration. The current frontend uses local session records.";
