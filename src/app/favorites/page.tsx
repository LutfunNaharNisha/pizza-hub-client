"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { useFavorites } from "@/lib/hooks";
import type { MenuItem } from "@/lib/types";
import { MenuCard } from "@/components/MenuCard";
import { EmptyState } from "@/components/dashboard-shared";
import { PageLoader, Skeleton } from "@/components/ui/skeleton";

export default function FavoritesPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const { favorites } = useFavorites();
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isPending && !session) router.replace("/sign-in?callbackUrl=%2Ffavorites");
  }, [isPending, session, router]);

  useEffect(() => {
    if (!session) return;
    let alive = true;
    apiFetch<MenuItem[]>("/api/menu-items", { public: true })
      .then((all) => alive && setItems((Array.isArray(all) ? all : []).filter((x) => favorites.includes(x.id))))
      .catch(() => alive && setItems([]))
      .finally(() => alive && setLoading(false));
    return () => { alive = false; };
  }, [session, favorites]);

  if (isPending || !session) return <PageLoader label="Loading favorites…" />;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold">My Favorites</h1>
      <p className="mt-1 text-stone-500">Pizzas you&apos;ve saved for later.</p>
      <div className="mt-8">
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-80 w-full" />)}
          </div>
        ) : items.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => <MenuCard key={item.id} item={item} />)}
          </div>
        ) : (
          <EmptyState title="No favorites yet" description="Tap the heart on any pizza to save it here." />
        )}
      </div>
      <Link href="/menu" className="mt-6 inline-block text-sm font-semibold text-orange-600 hover:underline">← Browse the menu</Link>
    </div>
  );
}
