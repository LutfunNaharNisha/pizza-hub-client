"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Crown, MapPin, Store } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { getSessionUser, useSession } from "@/lib/auth-client";
import { useAuthProfile } from "@/lib/hooks";
import { dashboardPathFor } from "@/lib/constants";
import type { MenuItem } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { SafeImage } from "@/components/SafeImage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageLoader } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";

export default function ItemDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const user = getSessionUser(session?.user);
  const { profile } = useAuthProfile();
  const [item, setItem] = useState<MenuItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [placing, setPlacing] = useState(false);
  const [form, setForm] = useState({ deliveryDate: "", deliveryAddress: "", message: "" });

  // Private route: redirect only AFTER the session has resolved.
  useEffect(() => {
    if (!isPending && !session) {
      router.replace(`/sign-in?callbackUrl=${encodeURIComponent(`/menu/${id}`)}`);
    }
  }, [isPending, session, router, id]);

  useEffect(() => {
    if (!session) return;
    let alive = true;
    setLoading(true);
    apiFetch<MenuItem>(`/api/menu-items/${id}`)
      .then((d) => alive && setItem(d))
      .catch(() => alive && setNotFound(true))
      .finally(() => alive && setLoading(false));
    return () => { alive = false; };
  }, [id, session]);

  if (isPending || (session && loading)) return <PageLoader label="Loading item details…" />;

  if (!session) return <PageLoader label="Redirecting to sign in…" />;

  if (notFound || !item) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold">Item not found</h1>
        <p className="mt-2 text-stone-500">This item doesn&apos;t exist, isn&apos;t approved yet, or has been removed.</p>
        <Button className="mt-6" onClick={() => router.push("/menu")}>Back to Browse Menu</Button>
      </div>
    );
  }

  const role = profile?.role || user?.role;
  const isOwnItem = user && item.vendorId === user.id;
  const canOrder = role !== "admin" && !isOwnItem;
  const images = item.images?.length ? item.images : [item.image].filter(Boolean);
  const today = new Date().toISOString().slice(0, 10);

  const placeOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.deliveryDate) return toast.error("Please choose a delivery date");
    if (!form.deliveryAddress.trim()) return toast.error("Please enter a delivery address");
    setPlacing(true);
    try {
      await apiFetch("/api/orders", { method: "POST", body: { itemId: item.id, ...form } });
      toast.success("Order placed successfully! The vendor will review it shortly.");
      router.push(dashboardPathFor(role) + (role === "vendor" ? "" : "/orders"));
      if (role === "vendor") router.push("/dashboard/customer/orders");
    } catch (err: any) {
      toast.error(err.message || "Could not place order");
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-2">
        <div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-orange-50 shadow-sm dark:bg-stone-800">
            <SafeImage eager fill sizes="(max-width: 1024px) 100vw, 50vw" src={images[activeImage] || ""} alt={item.itemName} className="object-cover" />
          </div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-2">
              {images.map((src, i) => (
                <button key={i} onClick={() => setActiveImage(i)} className={`overflow-hidden rounded-lg border-2 ${i === activeImage ? "border-orange-600" : "border-transparent"}`}>
                  <SafeImage src={src} alt="" width={80} height={64} className="h-16 w-20 object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{item.category}</Badge>
            {item.vendor?.subscriptionPlan === "premium" && (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-0.5 text-xs font-bold text-white">
                <Crown className="h-3.5 w-3.5" /> Premium Vendor
              </span>
            )}
          </div>
          <h1 className="mt-3 text-3xl font-extrabold">{item.itemName}</h1>
          <p className="mt-2 text-2xl font-bold text-orange-600">{formatPrice(item.price)}</p>
          <p className="mt-3 text-stone-600 dark:text-stone-300">{item.description}</p>
          <div className="mt-4 space-y-1 text-sm text-stone-500 dark:text-stone-400">
            <p className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-orange-600" /> {item.location}</p>
            <p className="flex items-center gap-1.5"><Store className="h-4 w-4 text-orange-600" /> {item.vendor?.businessName || item.vendor?.name}</p>
          </div>

          <Card className="mt-6">
            <CardHeader><CardTitle>Place an Order</CardTitle></CardHeader>
            <CardContent>
              {isOwnItem ? (
                <p className="text-sm text-amber-700 dark:text-amber-400">This is your own item — vendors cannot order their own items.</p>
              ) : role === "admin" ? (
                <p className="text-sm text-amber-700 dark:text-amber-400">Admins cannot place customer orders.</p>
              ) : (
                <form onSubmit={placeOrder} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="deliveryDate">Delivery Date</Label>
                    <Input id="deliveryDate" type="date" min={today} required value={form.deliveryDate} onChange={(e) => setForm({ ...form, deliveryDate: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="deliveryAddress">Delivery Address</Label>
                    <Textarea id="deliveryAddress" required placeholder="Street, building, area…" value={form.deliveryAddress} onChange={(e) => setForm({ ...form, deliveryAddress: e.target.value })} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Additional Message / Special Instructions</Label>
                    <Textarea id="message" placeholder="Extra cheese, less spicy…" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                  </div>
                  <Button type="submit" className="w-full" disabled={placing || !canOrder}>
                    {placing ? "Placing order…" : "Order Now — Pay"}
                  </Button>
                  <p className="text-center text-xs text-stone-400">Pay on delivery. The vendor confirms your order first.</p>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
