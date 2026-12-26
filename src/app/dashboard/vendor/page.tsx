"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, Crown, MenuSquare, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { BarChart, StatCard } from "@/components/dashboard-shared";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PageLoader } from "@/components/ui/skeleton";

interface Stats {
  totalItems: number; activeItems: number; pendingItems: number;
  pendingOrders: number; acceptedOrders: number; rejectedOrders: number;
  subscriptionPlan: string; subscriptionExpiresAt?: string | null;
  last7Days: { date: string; count: number }[];
  byCategory: { name: string; count: number }[];
}

export default function VendorOverview() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    apiFetch<Stats>("/api/stats/vendor")
      .then(setStats)
      .catch((e) => toast.error(e.message || "Could not load overview"));
  }, []);

  if (!stats) return <PageLoader label="Loading vendor overview…" />;
  const premium = stats.subscriptionPlan === "premium";

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-extrabold">Vendor Overview</h1>
        <Badge className={premium ? "bg-amber-500 text-white border-amber-500" : ""}>
          {premium ? "Premium Plan" : "Free Plan"}
        </Badge>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Menu Items" value={stats.totalItems} icon={<MenuSquare className="h-6 w-6" />} />
        <StatCard title="Active (Approved)" value={stats.activeItems} icon={<CheckCircle2 className="h-6 w-6" />} accent="bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400" />
        <StatCard title="Pending Orders" value={stats.pendingOrders} icon={<Clock className="h-6 w-6" />} accent="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400" />
        <StatCard title="Accepted Orders" value={stats.acceptedOrders} icon={<ShoppingBag className="h-6 w-6" />} accent="bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-400" />
      </div>

      {!premium && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950/30">
          <p className="flex items-center gap-2 text-sm font-medium text-amber-800 dark:text-amber-300">
            <Crown className="h-5 w-5 text-amber-500" />
            Free plan: max 3 active items. Upgrade to Premium for unlimited items + featured placement.
          </p>
          <Link href="/dashboard/vendor/subscription"><Button size="sm">Upgrade to Premium</Button></Link>
        </div>
      )}

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <BarChart data={stats.last7Days} label="Orders — Last 7 Days" />
        <BarChart data={stats.byCategory.map((c) => ({ name: c.name, count: c.count }))} label="Menu Items by Category" />
      </div>
    </div>
  );
}
