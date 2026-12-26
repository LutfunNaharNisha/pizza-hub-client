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

export default function CustomerOrdersPage() {
  const [orders, setOrders] = useState<Order[] | null>(null);
  const [busyId, setBusyId] = useState<string>("");

  const load = () => {
    apiFetch<Order[]>("/api/orders/mine")
      .then((d) => setOrders(Array.isArray(d) ? d : []))
      .catch((e) => { toast.error(e.message || "Could not load orders"); setOrders([]); });
  };

  useEffect(load, []);

  const cancel = async (id: string) => {
    setBusyId(id);
    try {
      await apiFetch(`/api/orders/${id}/cancel`, { method: "PATCH" });
      toast.success("Order cancelled");
      load();
    } catch (err: any) {
      toast.error(err.message || "Could not cancel order");
    } finally {
      setBusyId("");
    }
  };

  if (!orders) return <PageLoader label="Loading your orders…" />;

  return (
    <div>
      <h1 className="text-2xl font-extrabold">My Orders</h1>
      <p className="mt-1 text-sm text-stone-500">Track, review and cancel pending orders.</p>
      <div className="mt-6 space-y-4">
        {!orders.length && <EmptyState title="No orders yet" description="Browse the menu and place your first order." />}
        {orders.map((o) => (
          <Card key={o.id}>
            <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
              {o.item?.image && (
                // eslint-disable-next-line @next/next/no-img-element
                <SafeImage src={o.item.image || ""} alt={o.item.itemName} width={96} height={80} className="h-20 w-24 shrink-0 rounded-lg bg-orange-50 object-cover dark:bg-stone-800" />
              )}
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{o.item?.itemName || "Menu item"}</p>
                <p className="text-sm text-stone-500">{o.vendor?.businessName || o.vendor?.name} · Delivery: {formatDate(o.deliveryDate)}</p>
                <p className="text-sm text-stone-500">Address: {o.deliveryAddress}</p>
                <p className="text-xs text-stone-400">Requested: {formatDate(o.createdAt)}</p>
                {o.message && <p className="mt-1 text-sm">“{o.message}”</p>}
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge status={o.status} />
                {o.status === "pending" && (
                  <Button variant="destructive" size="sm" disabled={busyId === o.id} onClick={() => cancel(o.id)}>
                    {busyId === o.id ? "Cancelling…" : "Cancel Order"}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
