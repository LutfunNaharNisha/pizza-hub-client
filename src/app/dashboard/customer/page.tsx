"use client";

import { useEffect, useState } from "react";
import { Ban, CheckCircle2, Clock, ShoppingBag, XCircle } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { BarChart, StatCard } from "@/components/dashboard-shared";
import { PageLoader } from "@/components/ui/skeleton";

interface Stats { total: number; pending: number; accepted: number; rejected: number; cancelled: number; last7Days: { date: string; count: number }[] }

export default function CustomerOverview() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    apiFetch<Stats>("/api/stats/customer")
      .then(setStats)
      .catch((e) => toast.error(e.message || "Could not load overview"));
  }, []);

  if (!stats) return <PageLoader label="Loading overview…" />;

  return (
    <div>
      <h1 className="text-2xl font-extrabold">Customer Overview</h1>
      <p className="mt-1 text-sm text-stone-500">Your ordering activity at a glance.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Orders" value={stats.total} icon={<ShoppingBag className="h-6 w-6" />} />
        <StatCard title="Pending" value={stats.pending} icon={<Clock className="h-6 w-6" />} accent="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400" />
        <StatCard title="Accepted" value={stats.accepted} icon={<CheckCircle2 className="h-6 w-6" />} accent="bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400" />
        <StatCard title="Rejected / Cancelled" value={stats.rejected + stats.cancelled} icon={<XCircle className="h-6 w-6" />} accent="bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400" />
      </div>
      <div className="mt-6">
        <BarChart data={stats.last7Days} label="Orders — Last 7 Days" />
      </div>
      <p className="mt-4 flex items-center gap-2 text-sm text-stone-400"><Ban className="h-4 w-4" /> Cancelled: {stats.cancelled}</p>
    </div>
  );
}
