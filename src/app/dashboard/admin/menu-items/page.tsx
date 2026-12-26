"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { CATEGORIES } from "@/lib/constants";
import type { MenuItem } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { EmptyState, StatusBadge } from "@/components/dashboard-shared";
import { SafeImage } from "@/components/SafeImage";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { PageLoader } from "@/components/ui/skeleton";

export default function AdminMenuItemsPage() {
  const [items, setItems] = useState<MenuItem[] | null>(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");
  const [confirmDeleteId, setConfirmDeleteId] = useState<string>("");

  const load = () => {
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (status !== "all") params.set("status", status);
    if (category !== "all") params.set("category", category);
    apiFetch<MenuItem[]>(`/api/admin/menu-items?${params.toString()}`)
      .then((d) => setItems(Array.isArray(d) ? d : []))
      .catch((e) => { toast.error(e.message || "Could not load menu items"); setItems([]); });
  };

  useEffect(load, [search, status, category]);

  const setItemStatus = async (id: string, s: string) => {
    try {
      await apiFetch(`/api/menu-items/${id}/status`, { method: "PATCH", body: { status: s } });
      toast.success(`Item ${s}`);
      load();
    } catch (e: any) { toast.error(e.message || "Could not update item"); }
  };

  const remove = async (id: string) => {
    try {
      await apiFetch(`/api/menu-items/${id}`, { method: "DELETE" });
      toast.success("Item deleted");
      setConfirmDeleteId("");
      load();
    } catch (e: any) { toast.error(e.message || "Could not delete item"); }
  };

  if (!items) return <PageLoader label="Loading menu items…" />;

  return (
    <div>
      <h1 className="text-2xl font-extrabold">Manage Menu Items</h1>
      <p className="mt-1 text-sm text-stone-500">Review pending submissions. Only approved &amp; active items appear on the public menu.</p>

      <div className="mt-6 grid gap-3 md:grid-cols-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <Input className="pl-9" placeholder="Search items…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Select value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Filter by status">
          <option value="all">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
          <option value="inactive">Inactive</option>
        </Select>
        <Select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Filter by category">
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </Select>
      </div>

      <div className="mt-6 space-y-3">
        {!items.length && <EmptyState title="No items found" description="Nothing matches these filters." />}
        {items.map((item) => (
          <Card key={item.id}>
            <CardContent className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center">
              <SafeImage src={item.image || item.images?.[0] || ""} alt={item.itemName} width={96} height={80} className="h-20 w-24 shrink-0 rounded-lg bg-orange-50 object-cover dark:bg-stone-800" />
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{item.itemName} <span className="text-orange-600">{formatPrice(item.price)}</span></p>
                <p className="text-sm text-stone-500">{item.category} · {item.location} · by {item.vendor?.businessName || item.vendor?.name}</p>
                <div className="mt-1"><StatusBadge status={item.status} /></div>
              </div>
              <div className="flex flex-wrap gap-2">
                {item.status !== "approved" && <Button size="sm" onClick={() => setItemStatus(item.id, "approved")}>Approve</Button>}
                {item.status !== "rejected" && <Button size="sm" variant="secondary" onClick={() => setItemStatus(item.id, "rejected")}>Reject</Button>}
                {item.status === "approved" && <Button size="sm" variant="outline" onClick={() => setItemStatus(item.id, "inactive")}>Deactivate</Button>}
                {confirmDeleteId === item.id ? (
                  <>
                    <Button size="sm" variant="destructive" onClick={() => remove(item.id)}>Confirm Delete</Button>
                    <Button size="sm" variant="ghost" onClick={() => setConfirmDeleteId("")}>Cancel</Button>
                  </>
                ) : (
                  <Button size="sm" variant="destructive" onClick={() => setConfirmDeleteId(item.id)}>Delete</Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
