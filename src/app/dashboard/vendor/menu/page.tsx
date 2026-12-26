"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import type { MenuItem } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { EmptyState, StatusBadge } from "@/components/dashboard-shared";
import { SafeImage } from "@/components/SafeImage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { PageLoader } from "@/components/ui/skeleton";

export default function VendorMenuPage() {
  const [items, setItems] = useState<MenuItem[] | null>(null);

  const load = () => {
    apiFetch<MenuItem[]>("/api/menu-items/mine")
      .then((d) => setItems(Array.isArray(d) ? d : []))
      .catch((e) => { toast.error(e.message || "Could not load menu items"); setItems([]); });
  };
  useEffect(load, []);

  const [confirmDeleteId, setConfirmDeleteId] = useState<string>("");
  const remove = async (id: string) => {
    try {
      await apiFetch(`/api/menu-items/${id}`, { method: "DELETE" });
      toast.success("Menu item deleted");
      setConfirmDeleteId("");
      load();
    } catch (e: any) { toast.error(e.message || "Could not delete item"); }
  };

  const toggleActive = async (item: MenuItem) => {
    try {
      await apiFetch(`/api/menu-items/${item.id}/status`, { method: "PATCH", body: { isActive: !item.isActive } });
      toast.success(!item.isActive ? "Item is now available" : "Item hidden from customers");
      load();
    } catch (e: any) { toast.error(e.message || "Could not update availability"); }
  };

  if (!items) return <PageLoader label="Loading your menu items…" />;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold">My Menu Items</h1>
        <Link href="/dashboard/vendor/add-item"><Button size="sm"><Plus className="h-4 w-4" /> Add Item</Button></Link>
      </div>
      <div className="mt-6 space-y-4">
        {!items.length && <EmptyState title="No menu items yet" description="Add your first pizza and submit it for admin approval." />}
        {items.map((item) => (
          <Card key={item.id}>
            <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
              <SafeImage src={item.image || item.images?.[0] || ""} alt={item.itemName} width={96} height={80} className="h-20 w-24 shrink-0 rounded-lg bg-orange-50 object-cover dark:bg-stone-800" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{item.itemName} <span className="text-orange-600">{formatPrice(item.price)}</span></p>
                <p className="text-sm text-stone-500">{item.category} · {item.location}</p>
                <div className="mt-1 flex flex-wrap gap-2">
                  <StatusBadge status={item.status} />
                  <Badge>{item.isActive ? "Available" : "Hidden"}</Badge>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button size="sm" variant="outline" onClick={() => toggleActive(item)}>{item.isActive ? "Hide" : "Show"}</Button>
                <Link href={`/dashboard/vendor/edit-item/${item.id}`}>
                  <Button size="sm" variant="secondary"><Pencil className="h-4 w-4" /> Edit</Button>
                </Link>
                {confirmDeleteId === item.id ? (
                  <>
                    <Button size="sm" variant="destructive" onClick={() => remove(item.id)}>Confirm Delete</Button>
                    <Button size="sm" variant="ghost" onClick={() => setConfirmDeleteId("")}>Cancel</Button>
                  </>
                ) : (
                  <Button size="sm" variant="destructive" onClick={() => setConfirmDeleteId(item.id)}><Trash2 className="h-4 w-4" /> Delete</Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
