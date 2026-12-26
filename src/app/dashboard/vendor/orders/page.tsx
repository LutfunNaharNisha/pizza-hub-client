"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import type { Order } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { EmptyState, StatusBadge } from "@/components/dashboard-shared";
import { SafeImage } from "@/components/SafeImage";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageLoader } from "@/components/ui/skeleton";

export default function VendorOrdersPage() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [busyId, setBusyId] = useState("");

  const load = () => {
    apiFetch<Order[]>("/api/orders/vendor")
      .then((d) => setOrders(Array.isArray(d) ? d : []))
      .catch((e) => { toast.error(e.message || "Could not load orders"); setOrders([]); });
  };
  useEffect(load, []);

  const act = async (id: string, action: "accept" | "reject") => {
    setBusyId(id);
    try {
      await apiFetch(`/api/orders/${id}/vendor-action`, { method: "PATCH", body: { action } });
      toast.success(action === "accept" ? "Order accepted" : "Order rejected");
      load();
    } catch (e: any) {
      toast.error(e.message || "Could not update order");
    } finally {
      setBusyId("");
    }
  };

  if (!orders) return <PageLoader label="Loading customer orders…" />;

  return (
    <div>
      <h1 className="text-2xl font-extrabold">Customer Orders</h1>
      <p className="mt-1 text-sm text-stone-500">Accept or reject pending orders. Each order can be actioned only once.</p>
      <div className="mt-6 space-y-4">
        {!orders.length && <EmptyState title="No orders yet" description="Customer orders for your items will appear here." />}
        {orders.map((o) => (
          <Card key={o.id}>
            <CardContent className="flex flex-col gap-4 p-4 lg:flex-row lg:items-center">
              {o.item?.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <SafeImage src={o.item.image || ""} alt={o.item.itemName} width={96} height={80} className="h-20 w-24 shrink-0 rounded-lg bg-orange-50 object-cover dark:bg-stone-800" />
              )}
              <div className="min-w-0 flex-1 space-y-0.5">
                <p className="font-semibold">{o.item?.itemName || "Menu item"}</p>
                <p className="text-sm text-stone-500">
                  Customer: {o.customer?.name} ({o.customer?.email})
                </p>
                <p className="text-sm text-stone-500">Delivery: {formatDate(o.deliveryDate)} · {o.deliveryAddress}</p>
                {o.message && <p className="text-sm">Note: “{o.message}”</p>}
                <p className="text-xs text-stone-400">Requested: {formatDate(o.createdAt)}</p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={o.status} />
                {o.status === "pending" && (
                  <>
                    <Button size="sm" disabled={busyId === o.id} onClick={() => act(o.id, "accept")}>Accept</Button>
                    <Button size="sm" variant="destructive" disabled={busyId === o.id} onClick={() => act(o.id, "reject")}>Reject</Button>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
