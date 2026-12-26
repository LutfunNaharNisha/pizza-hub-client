"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import type { Transaction } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { EmptyState } from "@/components/dashboard-shared";
import { Badge } from "@/components/ui/badge";
import { PageLoader } from "@/components/ui/skeleton";

export default function AdminTransactionsPage() {
  const [txs, setTxs] = useState<Transaction[] | null>(null);

  useEffect(() => {
    apiFetch<Transaction[]>("/api/admin/transactions")
      .then((d) => setTxs(Array.isArray(d) ? d : []))
      .catch((e) => { toast.error(e.message || "Could not load transactions"); setTxs([]); });
  }, []);

  if (!txs) return <PageLoader label="Loading transactions…" />;

  return (
    <div>
      <h1 className="text-2xl font-extrabold">Transactions</h1>
      <p className="mt-1 text-sm text-stone-500">Premium subscription payments. Records are read-only — payment status is owned by Stripe webhooks.</p>

      <div className="mt-6 overflow-x-auto rounded-xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-stone-200 text-stone-500 dark:border-stone-800">
            <tr>
              <th className="px-4 py-3 font-semibold">Vendor</th>
              <th className="px-4 py-3 font-semibold">Plan</th>
              <th className="px-4 py-3 font-semibold">Amount</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Date</th>
            </tr>
          </thead>
          <tbody>
            {txs.map((t) => (
              <tr key={t.id} className="border-b border-stone-100 last:border-0 dark:border-stone-800">
                <td className="px-4 py-3">
                  <p className="font-medium">{t.vendor?.businessName || t.vendor?.name || "Unknown vendor"}</p>
                  <p className="text-xs text-stone-400">{t.vendor?.email}</p>
                </td>
                <td className="px-4 py-3 capitalize">{t.plan}</td>
                <td className="px-4 py-3">${Number(t.amount || 0).toFixed(2)} {t.currency}</td>
                <td className="px-4 py-3"><Badge className="capitalize">{t.status}</Badge></td>
                <td className="px-4 py-3">{formatDate(t.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!txs.length && <div className="p-6"><EmptyState title="No transactions yet" description="Premium upgrades will show up here automatically." /></div>}
      </div>
    </div>
  );
}
