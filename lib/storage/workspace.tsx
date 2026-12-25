"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { canTransition } from "@/lib/domain/orders";
import type {
  ActivityItem,
  ContactEnquiry,
  CropListing,
  IssueReport,
  NotificationPreferences,
  Order,
  OrderStatus,
  Quote,
  SourcingRequest,
  SupplierProfile,
  VerificationLabel,
  WorkspaceState,
} from "@/lib/domain/types";
import { createId, nowIso } from "@/lib/format";
import {
  clearAllReconnviaSession,
  readSession,
  subscribeSession,
  writeSession,
} from "@/lib/storage/session";

const KEY = "workspace";

const emptyState: WorkspaceState = {
  requests: [],
  supplierProfile: null,
  listings: [],
  quotes: [],
  orders: [],
  reports: [],
  activity: [],
  enquiries: [],
  notifications: {
    requestUpdates: true,
    quoteUpdates: true,
    orderUpdates: true,
  },
};

function getSnapshot() {
  return readSession(KEY, emptyState);
}

function getServerSnapshot() {
  return emptyState;
}

function write(next: WorkspaceState) {
  writeSession(KEY, next);
}

function withActivity(state: WorkspaceState, message: string): WorkspaceState {
  const item: ActivityItem = { id: createId("act"), message, at: nowIso() };
  return { ...state, activity: [item, ...state.activity].slice(0, 40) };
}

interface WorkspaceContextValue extends WorkspaceState {
  saveRequest: (request: Omit<SourcingRequest, "id" | "createdAt" | "updatedAt"> & { id?: string }) => SourcingRequest;
  updateRequestStatus: (id: string, status: SourcingRequest["status"]) => void;
  saveProfile: (profile: Omit<SupplierProfile, "id" | "verification" | "updatedAt" | "photoNames"> & { photoNames?: string[] }) => void;
  saveListing: (listing: Omit<CropListing, "id" | "updatedAt"> & { id?: string }) => void;
  removeListing: (id: string) => void;
  saveQuote: (quote: Omit<Quote, "id" | "createdAt" | "status" | "supplierId">) => Quote | null;
  acceptQuote: (quoteId: string) => Order | null;
  updateOrderStatus: (orderId: string, status: OrderStatus, note?: string) => boolean;
  confirmReceipt: (orderId: string) => boolean;
  saveOrderNotes: (orderId: string, paymentNotes: string, transportNotes: string) => void;
  saveReport: (report: Omit<IssueReport, "id" | "createdAt">) => void;
  saveEnquiry: (enquiry: Omit<ContactEnquiry, "id" | "createdAt">) => ContactEnquiry;
  saveNotifications: (prefs: NotificationPreferences) => void;
  recordVerification: (label: VerificationLabel, scope: string, reviewer: string) => void;
  resetWorkspace: () => void;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const state = useSyncExternalStore(subscribeSession, getSnapshot, getServerSnapshot);

  const saveRequest = useCallback<WorkspaceContextValue["saveRequest"]>((input) => {
    const current = getSnapshot();
    const timestamp = nowIso();
    const existing = input.id ? current.requests.find((item) => item.id === input.id) : undefined;
    const request: SourcingRequest = {
      ...input,
      id: existing?.id ?? createId("req"),
      createdAt: existing?.createdAt ?? timestamp,
      updatedAt: timestamp,
    };
    const requests = existing
      ? current.requests.map((item) => (item.id === request.id ? request : item))
      : [request, ...current.requests];
    write(withActivity({ ...current, requests }, existing ? "Sourcing request updated" : "Sourcing request saved"));
    return request;
  }, []);

  const updateRequestStatus = useCallback((id: string, status: SourcingRequest["status"]) => {
    const current = getSnapshot();
    write(
      withActivity(
        {
          ...current,
          requests: current.requests.map((item) =>
            item.id === id ? { ...item, status, updatedAt: nowIso() } : item,
          ),
        },
        `Request marked ${status}`,
      ),
    );
  }, []);

  const saveProfile = useCallback<WorkspaceContextValue["saveProfile"]>((input) => {
    const current = getSnapshot();
    const profile: SupplierProfile = {
      ...input,
      id: current.supplierProfile?.id ?? createId("sup"),
      photoNames: input.photoNames ?? current.supplierProfile?.photoNames ?? [],
      verification: current.supplierProfile?.verification ?? "unverified",
      verificationScope: current.supplierProfile?.verificationScope,
      verificationReviewer: current.supplierProfile?.verificationReviewer,
      verificationDate: current.supplierProfile?.verificationDate,
      updatedAt: nowIso(),
    };
    write(withActivity({ ...current, supplierProfile: profile }, "Supplier profile saved"));
  }, []);

  const saveListing = useCallback<WorkspaceContextValue["saveListing"]>((input) => {
    const current = getSnapshot();
    const listing: CropListing = {
      ...input,
      id: input.id ?? createId("lst"),
      updatedAt: nowIso(),
    };
    const exists = current.listings.some((item) => item.id === listing.id);
    const listings = exists
      ? current.listings.map((item) => (item.id === listing.id ? listing : item))
      : [listing, ...current.listings];
    write(withActivity({ ...current, listings }, exists ? "Crop listing updated" : "Crop listing saved"));
  }, []);

  const removeListing = useCallback((id: string) => {
    const current = getSnapshot();
    write(
      withActivity(
        { ...current, listings: current.listings.filter((item) => item.id !== id) },
        "Crop listing removed",
      ),
    );
  }, []);

  const saveQuote = useCallback<WorkspaceContextValue["saveQuote"]>((input) => {
    const current = getSnapshot();
    if (!current.supplierProfile) return null;
    const quote: Quote = {
      ...input,
      id: createId("quo"),
      supplierId: current.supplierProfile.id,
      status: "submitted",
      createdAt: nowIso(),
    };
    write(withActivity({ ...current, quotes: [quote, ...current.quotes] }, "Quotation saved"));
    return quote;
  }, []);

  const acceptQuote = useCallback((quoteId: string) => {
    const current = getSnapshot();
    const quote = current.quotes.find((item) => item.id === quoteId);
    if (!quote || quote.status !== "submitted") return null;
    if (current.orders.some((order) => order.quoteId === quoteId)) return null;
    const request = current.requests.find((item) => item.id === quote.requestId);
    if (!request) return null;
    const timestamp = nowIso();
    const order: Order = {
      id: createId("ord"),
      requestId: request.id,
      quoteId: quote.id,
      supplierId: quote.supplierId,
      status: "pending",
      agreedTerms: {
        crop: request.crop,
        quantity: quote.offeredQuantity,
        unit: quote.unit,
        unitPrice: quote.unitPrice,
        currency: quote.currency,
        quality: quote.quality,
        deliveryEstimate: quote.deliveryEstimate,
        validityDate: quote.validityDate,
        terms: quote.terms,
        deliveryLocation: request.deliveryLocation,
        requiredDate: request.requiredDate,
      },
      history: [{ status: "pending", at: timestamp, note: "Local order draft created from accepted quotation" }],
      receiptConfirmed: false,
      createdAt: timestamp,
      updatedAt: timestamp,
    };
    write(
      withActivity(
        {
          ...current,
          quotes: current.quotes.map((item) =>
            item.id === quoteId
              ? { ...item, status: "accepted" }
              : item.requestId === quote.requestId && item.status === "submitted"
                ? { ...item, status: "declined" }
                : item,
          ),
          orders: [order, ...current.orders],
        },
        "Quotation accepted and local order draft created",
      ),
    );
    return order;
  }, []);

  const updateOrderStatus = useCallback((orderId: string, status: OrderStatus, note?: string) => {
    const current = getSnapshot();
    const order = current.orders.find((item) => item.id === orderId);
    if (!order || !canTransition(order.status, status)) return false;
    if (status === "completed" && !order.receiptConfirmed) return false;
    const timestamp = nowIso();
    write(
      withActivity(
        {
          ...current,
          orders: current.orders.map((item) =>
            item.id === orderId
              ? {
                  ...item,
                  status,
                  updatedAt: timestamp,
                  history: [...item.history, { status, at: timestamp, note }],
                }
              : item,
          ),
        },
        `Order marked ${status}`,
      ),
    );
    return true;
  }, []);

  const confirmReceipt = useCallback((orderId: string) => {
    const current = getSnapshot();
    const order = current.orders.find((item) => item.id === orderId);
    if (!order || order.status !== "delivered") return false;
    write(
      withActivity(
        {
          ...current,
          orders: current.orders.map((item) =>
            item.id === orderId ? { ...item, receiptConfirmed: true, updatedAt: nowIso() } : item,
          ),
        },
        "Receipt confirmed",
      ),
    );
    return true;
  }, []);

  const saveOrderNotes = useCallback((orderId: string, paymentNotes: string, transportNotes: string) => {
    const current = getSnapshot();
    write({
      ...current,
      orders: current.orders.map((item) =>
        item.id === orderId ? { ...item, paymentNotes, transportNotes, updatedAt: nowIso() } : item,
      ),
    });
  }, []);

  const saveReport = useCallback((report: Omit<IssueReport, "id" | "createdAt">) => {
    const current = getSnapshot();
    write(
      withActivity(
        {
          ...current,
          reports: [{ ...report, id: createId("rep"), createdAt: nowIso() }, ...current.reports],
        },
        "Issue report saved",
      ),
    );
  }, []);

  const saveEnquiry = useCallback((enquiry: Omit<ContactEnquiry, "id" | "createdAt">) => {
    const current = getSnapshot();
    const record = { ...enquiry, id: createId("enq"), createdAt: nowIso() };
    write({ ...current, enquiries: [record, ...current.enquiries] });
    return record;
  }, []);

  const saveNotifications = useCallback((prefs: NotificationPreferences) => {
    const current = getSnapshot();
    write({ ...current, notifications: prefs });
  }, []);

  const recordVerification = useCallback((label: VerificationLabel, scope: string, reviewer: string) => {
    const current = getSnapshot();
    if (!current.supplierProfile) return;
    write(
      withActivity(
        {
          ...current,
          supplierProfile: {
            ...current.supplierProfile,
            verification: label,
            verificationScope: scope,
            verificationReviewer: reviewer,
            verificationDate: nowIso(),
            updatedAt: nowIso(),
          },
        },
        "Verification review recorded",
      ),
    );
  }, []);

  const resetWorkspace = useCallback(() => {
    clearAllReconnviaSession();
  }, []);

  const value = useMemo<WorkspaceContextValue>(
    () => ({
      ...state,
      saveRequest,
      updateRequestStatus,
      saveProfile,
      saveListing,
      removeListing,
      saveQuote,
      acceptQuote,
      updateOrderStatus,
      confirmReceipt,
      saveOrderNotes,
      saveReport,
      saveEnquiry,
      saveNotifications,
      recordVerification,
      resetWorkspace,
    }),
    [
      state,
      saveRequest,
      updateRequestStatus,
      saveProfile,
      saveListing,
      removeListing,
      saveQuote,
      acceptQuote,
      updateOrderStatus,
      confirmReceipt,
      saveOrderNotes,
      saveReport,
      saveEnquiry,
      saveNotifications,
      recordVerification,
      resetWorkspace,
    ],
  );

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function useWorkspace() {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error("useWorkspace must be used within WorkspaceProvider");
  }
  return context;
}
