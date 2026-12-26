"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { getSessionUser, useSession } from "@/lib/auth-client";
import { dashboardPathFor } from "@/lib/constants";
import { PageLoader } from "@/components/ui/skeleton";

/** /dashboard entrypoint: send each role to its own dashboard.
 *  Waits for the session so a reload never bounces to /sign-in. */
export default function DashboardIndex() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const user = getSessionUser(session?.user);

  useEffect(() => {
    if (isPending) return;
    if (!session) {
      router.replace("/sign-in?callbackUrl=%2Fdashboard");
      return;
    }
    router.replace(dashboardPathFor(user?.role));
  }, [isPending, session, user?.role, router]);

  return <PageLoader label="Opening your dashboard…" />;
}
