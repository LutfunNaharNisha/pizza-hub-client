"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { CATEGORIES } from "@/lib/constants";
import type { MenuItem } from "@/lib/types";
import { MenuCard } from "@/components/MenuCard";
import { EmptyState } from "@/components/dashboard-shared";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";

function BrowseInner() {
  const searchParams = useSearchParams();
  const [items, setItems] = useState<MenuItem[]>([]);
  const [locations, setLocations] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "All");
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [sort, setSort] = useState("");

  useEffect(() => {
    apiFetch<{ locations: string[] }>("/api/menu-items/meta", { public: true })
      .then((d) => setLocations(d.locations || []))
      .catch(() => setLocations([]));
  }, []);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (category && category !== "All") params.set("category", category);
    if (location.trim()) params.set("location", location.trim());
    if (sort) params.set("sort", sort);
    const t = setTimeout(() => {
      apiFetch<MenuItem[]>(`/api/menu-items?${params.toString()}`, { public: true })
        .then((data) => alive && setItems(Array.isArray(data) ? data : []))
        .catch(() => alive && setItems([]))
        .finally(() => alive && setLoading(false));
    }, 250);
    return () => { alive = false; clearTimeout(t); };
  }, [search, category, location, sort]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold">Browse Menu</h1>
      <p className="mt-1 text-stone-500">Approved &amp; active items from local pizza shops.</p>

      <div className="mt-6 grid gap-3 md:grid-cols-4">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <Input className="pl-9" placeholder="Search by name…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category">
          <option value="All">All Categories</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </Select>
        <Input list="locations" placeholder="Filter by location…" value={location} onChange={(e) => setLocation(e.target.value)} />
        <datalist id="locations">
          {locations.map((l) => <option key={l} value={l} />)}
        </datalist>
        <Select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort by price">
          <option value="">Sort: Featured</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </Select>
      </div>

      <div className="mt-8">
        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-80 w-full" />)}
          </div>
        ) : items.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => <MenuCard key={item.id} item={item} />)}
          </div>
        ) : (
          <EmptyState title="No items found" description="Try a different search, category or location." />
        )}
      </div>
    </div>
  );
}

export default function BrowseMenuPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-16"><Skeleton className="h-96 w-full" /></div>}>
      <BrowseInner />
    </Suspense>
  );
}
