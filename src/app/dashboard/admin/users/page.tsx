"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import type { Profile } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { EmptyState } from "@/components/dashboard-shared";
import { SafeImage } from "@/components/SafeImage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { PageLoader } from "@/components/ui/skeleton";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<Profile[] | null>(null);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("all");

  const load = () => {
    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (role !== "all") params.set("role", role);
    apiFetch<Profile[]>(`/api/users?${params.toString()}`)
      .then((d) => setUsers(Array.isArray(d) ? d : []))
      .catch((e) => { toast.error(e.message || "Could not load users"); setUsers([]); });
  };

  useEffect(load, [search, role]);

  const toggleBlock = async (u: Profile) => {
    try {
      await apiFetch(`/api/users/${u.id}/block`, { method: "PATCH", body: { isBlocked: !u.isBlocked } });
      toast.success(!u.isBlocked ? `${u.name} has been blocked` : `${u.name} has been unblocked`);
      load();
    } catch (e: any) { toast.error(e.message || "Could not update user"); }
  };

  if (!users) return <PageLoader label="Loading users…" />;

  return (
    <div>
      <h1 className="text-2xl font-extrabold">Manage Users</h1>
      <p className="mt-1 text-sm text-stone-500">Search, filter by role, and block/unblock accounts. Blocked users lose access to protected features immediately.</p>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <Input className="pl-9" placeholder="Search by name or email…" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <Select value={role} onChange={(e) => setRole(e.target.value)} aria-label="Filter by role">
          <option value="all">All Roles</option>
          <option value="customer">Customer</option>
          <option value="vendor">Vendor</option>
          <option value="admin">Admin</option>
        </Select>
      </div>

      <div className="mt-6 space-y-3">
        {!users.length && <EmptyState title="No users found" description="Try a different search or filter." />}
        {users.map((u) => (
          <Card key={u.id}>
            <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
              {u.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <SafeImage src={u.image || ""} alt={u.name} width={44} height={44} className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-orange-100 dark:ring-stone-700" />
              ) : (
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-orange-600 font-bold text-white">{u.name?.charAt(0)?.toUpperCase()}</span>
              )}
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{u.name} {u.isBlocked && <Badge className="ml-1 bg-red-100 text-red-700 border-red-200">Blocked</Badge>}</p>
                <p className="truncate text-sm text-stone-500">{u.email} · Joined {formatDate(u.createdAt)}</p>
              </div>
              <Badge className="capitalize">{u.role}</Badge>
              {u.role === "vendor" && <Badge>{u.subscriptionPlan}</Badge>}
              {u.role !== "admin" && (
                <Button size="sm" variant={u.isBlocked ? "default" : "destructive"} onClick={() => toggleBlock(u)}>
                  {u.isBlocked ? "Unblock" : "Block"}
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
