"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

function SuccessInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session, isPending } = useSession();
  const [status, setStatus] = useState<"verifying" | "done" | "error">("verifying");
  const ran = useRef(false);

  useEffect(() => {
    if (!isPending && !session) router.replace("/sign-in?callbackUrl=%2Fpayment-success");
  }, [isPending, session, router]);

  useEffect(() => {
    if (!session || ran.current) return;
    ran.current = true;
    const sessionId = searchParams.get("session_id");
    if (!sessionId) {
      setStatus("done");
      return;
    }
    (async () => {
      try {
        await apiFetch("/api/stripe/verify-session?session_id=" + encodeURIComponent(sessionId));
        setStatus("done");
        toast.success("Premium subscription activated!");
      } catch (e: any) {
        // The webhook may still be processing — show success shell,
        // Premium will appear once Stripe confirms (usually seconds).
        setStatus("done");
        toast.info(e.message || "Confirming your payment…");
      }
    })();
  }, [session, searchParams]);

  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      {status === "verifying" ? (
        <>
          <Loader2 className="h-14 w-14 animate-spin text-orange-600" />
          <h1 className="mt-4 text-2xl font-bold">Confirming your payment…</h1>
          <p className="mt-1 text-sm text-stone-500">Verifying with Stripe before activating Premium.</p>
        </>
      ) : (
        <>
          <CheckCircle2 className="h-16 w-16 text-green-600" />
          <h1 className="mt-4 text-3xl font-extrabold">Payment Successful!</h1>
          <p className="mt-2 text-stone-500">
            Thank you — your Premium subscription is being activated via Stripe&apos;s verified webhook. Unlimited menu items, featured placement and your Premium badge are on the way.
          </p>
          <div className="mt-6 flex gap-3">
            <Link href="/dashboard/vendor/subscription"><Button>View Subscription</Button></Link>
            <Link href="/dashboard/vendor"><Button variant="outline">Vendor Dashboard</Button></Link>
          </div>
        </>
      )}
    </div>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-xl px-4 py-24"><Skeleton className="h-64 w-full" /></div>}>
      <SuccessInner />
    </Suspense>
  );
}
