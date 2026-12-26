"use client";

import { useRouter } from "next/navigation";
import { Crown, Heart, MapPin, Store } from "lucide-react";
import { toast } from "sonner";
import { getSessionUser, useSession } from "@/lib/auth-client";
import { useFavorites } from "@/lib/hooks";
import type { MenuItem } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { SafeImage } from "./SafeImage";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

export function MenuCard({ item }: { item: MenuItem }) {
  const router = useRouter();
  const { data: session } = useSession();
  const user = getSessionUser(session?.user);
  const { toggle, isFavorite } = useFavorites();
  const premium = item.vendor?.subscriptionPlan === "premium";

  const handleView = () => {
    if (!user) {
      toast.info("Please sign in to view details and order");
      router.push(`/sign-in?callbackUrl=${encodeURIComponent(`/menu/${item.id}`)}`);
      return;
    }
    router.push(`/menu/${item.id}`);
  };

  const handleFavorite = () => {
    if (!user) {
      toast.info("Sign in to save favorites");
      router.push("/sign-in");
      return;
    }
    toggle(item.id);
    toast.success(isFavorite(item.id) ? "Removed from favorites" : "Added to favorites");
  };

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition hover:shadow-md dark:border-stone-800 dark:bg-stone-900">
      <div className="relative aspect-[16/10] overflow-hidden bg-orange-50 dark:bg-stone-800">
        <SafeImage fill src={item.image || item.images?.[0] || ""} alt={item.itemName} className="object-cover transition duration-500 group-hover:scale-105" />
        <button
          onClick={handleFavorite}
          aria-label="Toggle favorite"
          className="absolute right-3 top-3 rounded-full bg-white/90 p-2 shadow hover:bg-white dark:bg-stone-900/90"
        >
          <Heart className={`h-4 w-4 ${isFavorite(item.id) ? "fill-red-500 text-red-500" : "text-stone-500"}`} />
        </button>
        {premium && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-1 text-xs font-bold text-white shadow">
            <Crown className="h-3.5 w-3.5" /> Premium
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold leading-tight">{item.itemName}</h3>
          <span className="font-bold text-orange-600">{formatPrice(item.price)}</span>
        </div>
        <Badge className="w-fit">{item.category}</Badge>
        <p className="flex items-center gap-1 text-sm text-stone-500 dark:text-stone-400">
          <MapPin className="h-4 w-4 shrink-0" /> {item.location}
        </p>
        <p className="flex items-center gap-1 text-sm text-stone-500 dark:text-stone-400">
          <Store className="h-4 w-4 shrink-0" /> {item.vendor?.businessName || item.vendor?.name || "Restaurant"}
        </p>
        <Button className="mt-auto w-full" onClick={handleView}>View Details</Button>
      </div>
    </div>
  );
}
