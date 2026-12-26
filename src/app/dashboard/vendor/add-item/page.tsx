"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { MenuItemForm } from "@/components/MenuItemForm";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AddMenuItemPage() {
  const router = useRouter();

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-extrabold">Add Menu Item</h1>
      <p className="mt-1 text-sm text-stone-500">New items start as <strong>Pending</strong> until an admin approves them.</p>
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Item Details</CardTitle>
          <CardDescription>Free plan allows up to 3 active items. Premium is unlimited.</CardDescription>
        </CardHeader>
        <CardContent>
          <MenuItemForm
            submitLabel="Submit for Approval"
            onSubmit={async (payload) => {
              await apiFetch("/api/menu-items", { method: "POST", body: payload });
              toast.success("Menu item submitted — pending admin approval");
              router.push("/dashboard/vendor/menu");
            }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
