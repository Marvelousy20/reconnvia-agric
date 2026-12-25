import type { CropListing, SourcingRequest, SupplierProfile } from "@/lib/domain/types";

export interface SupplierMatch {
  profile: SupplierProfile;
  listing: CropListing;
  reasons: string[];
}

export function matchSuppliers(
  request: SourcingRequest | undefined,
  profile: SupplierProfile | null,
  listings: CropListing[],
  filters: {
    crop?: string;
    region?: string;
    availability?: string;
    minCapacity?: number;
  },
): SupplierMatch[] {
  if (!profile) return [];

  return listings
    .filter((listing) => {
      if (filters.crop && !listing.crop.toLowerCase().includes(filters.crop.toLowerCase())) {
        return false;
      }
      if (filters.region && !profile.region.toLowerCase().includes(filters.region.toLowerCase())) {
        return false;
      }
      if (filters.availability && listing.availability !== filters.availability) {
        return false;
      }
      if (filters.minCapacity && listing.estimatedQuantity < filters.minCapacity) {
        return false;
      }
      return true;
    })
    .map((listing) => {
      const reasons: string[] = [];
      if (request) {
        if (listing.crop.toLowerCase() === request.crop.toLowerCase()) {
          reasons.push("Crop matches the selected request");
        }
        if (profile.country === request.country) {
          reasons.push("Supplier country matches the request");
        }
        if (profile.region.toLowerCase() === request.region.toLowerCase()) {
          reasons.push("Supplier region matches the request");
        }
        if (listing.unit === request.unit && listing.estimatedQuantity >= request.quantity) {
          reasons.push("Estimated capacity covers the requested quantity");
        }
        if (listing.availability === "available" || listing.availability === "upcoming") {
          reasons.push("Listing is marked available or upcoming");
        }
      } else {
        reasons.push("Listing matches the current filters");
      }
      return { profile, listing, reasons };
    });
}
