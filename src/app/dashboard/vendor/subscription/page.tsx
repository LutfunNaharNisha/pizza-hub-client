"use client";

import { useEffect, useState } from "react";
import { Check, Crown, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { useAuthProfile } from "@/lib/hooks";
import { formatDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PageLoader } from "@/components/ui/skeleton";

const FREE_FEATURES = ["Up to 3 active menu items", "Basic vendor dashboard", "Order management"];
const PREMIUM_FEATURES = ["Unlimited active menu items", "Premium vendor badge", "Featured homepage placement", "Everything in Free"];

export default function SubscriptionPage() {
  const { profile, refresh } = useAuthProfile();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  if (!profile) return <PageLoader label="Loading subscription…" />;
  const premium = profile.subscriptionPlan === "premium";

  const upgrade = async () => {
    setLoading(true);
    try {
      const data = await apiFetch<{ url: string }>("/api/stripe/create-checkout-session", { method: "POST", body: {} });
      if (data.url) {
        window.location.href = data.url;
        return;
      }
      throw new Error("Stripe did not return a checkout URL");
    } catch (e: any) {
      toast.error(e.message || "Could not start checkout");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-extrabold">Subscription</h1>
      <p className="mt-1 text-sm text-stone-500">Current plan: <strong className="capitalize">{profile.subscriptionPlan}</strong>
        {premium && profile.subscriptionExpiresAt ? ` · renews/expires ${formatDate(profile.subscriptionExpiresAt)}` : ""}
      </p>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <Card className={!premium ? "border-orange-500 ring-1 ring-orange-500" : ""}>
          <CardHeader>
            <CardTitle>Free</CardTitle>
            <CardDescription>$0 forever</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {FREE_FEATURES.map((f) => (
              <p key={f} className="flex items-center gap-2 text-sm"><Check className="h-4 w-4 text-green-600" /> {f}</p>
            ))}
            {!premium && <Badge className="mt-3">Current Plan</Badge>}
          </CardContent>
        </Card>

        <Card className={premium ? "border-amber-500 ring-1 ring-amber-500" : ""}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">Premium <Crown className="h-5 w-5 text-amber-500" /></CardTitle>
            <CardDescription>$9.99 / month via Stripe</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {PREMIUM_FEATURES.map((f) => (
              <p key={f} className="flex items-center gap-2 text-sm"><Check className="h-4 w-4 text-green-600" /> {f}</p>
            ))}
            {premium ? (
              <Badge className="mt-3 bg-amber-500 text-white border-amber-500">Current Plan — Active</Badge>
            ) : (
              <Button className="mt-3 w-full" onClick={upgrade} disabled={loading}>
                {loading ? <><Loader2 className="animate-spin" /> Redirecting to Stripe…</> : "Upgrade to Premium"}
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
      <p className="mt-4 text-xs text-stone-400">Payments are processed securely by Stripe Checkout (sandbox). Premium activates only after Stripe confirms payment via webhook/verification — never from the success page alone.</p>
    </div>
  );
}
