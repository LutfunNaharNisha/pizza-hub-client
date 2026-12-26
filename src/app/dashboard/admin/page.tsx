"use client";

import { useEffect, useState } from "react";
import { CreditCard, MenuSquare, ShoppingBag, Users } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { BarChart, StatCard } from "@/components/dashboard-shared";
import { PageLoader } from "@/components/ui/skeleton";

interface Stats {
  totalUsers: number; totalVendors: number; totalCustomers: number;
  totalItems: number; pendingItems: number; approvedItems: number;
  totalTransactions: number; revenue: number;
  last7Days: { date: string; count: number }[];
}

export default function AdminOverview() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    apiFetch<Stats>("/api/stats/admin")
      .then(setStats)
      .catch((e) => toast.error(e.message || "Could not load admin overview"));
  }, []);

  if (!stats) return <PageLoader label="Loading admin overview…" />;

  return (
    <div>
      <h1 className="text-2xl font-extrabold">Admin Overview</h1>
      <p className="mt-1 text-sm text-stone-500">Platform health at a glance.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard title="Total Users" value={stats.totalUsers} icon={<Users className="h-6 w-6" />} />
        <StatCard title="Vendors" value={stats.totalVendors} icon={<ShoppingBag className="h-6 w-6" />} accent="bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-400" />
        <StatCard title="Customers" value={stats.totalCustomers} icon={<Users className="h-6 w-6" />} accent="bg-violet-100 text-violet-700 dark:bg-violet-950 dark:text-violet-400" />
        <StatCard title="Menu Items" value={stats.totalItems} icon={<MenuSquare className="h-6 w-6" />} />
        <StatCard title="Pending Review" value={stats.pendingItems} icon={<MenuSquare className="h-6 w-6" />} accent="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400" />
        <StatCard title="Transactions" value={stats.totalTransactions} icon={<CreditCard className="h-6 w-6" />} accent="bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400" />
      </div>
      <p className="mt-4 text-sm text-stone-500">
        Approved items: <strong>{stats.approvedItems}</strong> · Total Premium revenue: <strong>${stats.revenue.toFixed(2)}</strong>
      </p>
      <div className="mt-6">
        <BarChart data={stats.last7Days} label="New User Signups — Last 7 Days" />
      </div>
    </div>
  );
}
