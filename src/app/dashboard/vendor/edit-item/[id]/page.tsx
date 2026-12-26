"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { MenuItemForm } from "@/components/MenuItemForm";
import type { MenuItem } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageLoader } from "@/components/ui/skeleton";

export default function EditMenuItemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const [item, setItem] = useState<MenuItem | null>(null);

  useEffect(() => {
    apiFetch<MenuItem>(`/api/menu-items/${id}`)
      .then(setItem)
      .catch((e) => toast.error(e.message || "Could not load item"));
  }, [id]);

  if (!item) return <PageLoader label="Loading item…" />;

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-extrabold">Edit Menu Item</h1>
      <Card className="mt-6">
        <CardHeader><CardTitle>{item.itemName}</CardTitle></CardHeader>
        <CardContent>
          <MenuItemForm
            initial={item}
            submitLabel="Save Changes"
            onSubmit={async (payload) => {
              await apiFetch(`/api/menu-items/${item.id}`, { method: "PUT", body: payload });
              toast.success("Menu item updated");
              router.push("/dashboard/vendor/menu");
            }}
          />
        </CardContent>
      </Card>
    </div>
  );
}
