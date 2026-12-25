"use client";

import { useParams } from "next/navigation";
import { OrderDetail } from "@/components/workspace/order-detail";

export default function SupplierOrderDetailPage() {
  const params = useParams<{ id: string }>();
  return <OrderDetail orderId={params.id} role="supplier" />;
}
