"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2, Pizza } from "lucide-react";
import { toast } from "sonner";
import { signIn } from "@/lib/auth-client";
import { clearApiToken } from "@/lib/api";
import { dashboardPathFor } from "@/lib/constants";
import { GoogleButton } from "@/components/GoogleButton";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";

function SignInInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [googleEnabled, setGoogleEnabled] = useState(false);

  useEffect(() => {
    fetch("/api/public-config", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setGoogleEnabled(Boolean(d?.google)))
      .catch(() => setGoogleEnabled(false));
  }, []);

  const callbackUrl = searchParams.get("callbackUrl") || searchParams.get("next");

  const handleGoogle = async () => {
    setGoogleLoading(true);
    const { error } = await signIn.social({
      provider: "google",
      callbackURL: callbackUrl || "/dashboard",
    });
    if (error) {
      toast.error(error.message || "Google sign-in failed");
      setGoogleLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { data, error } = await signIn.email({ email: form.email, password: form.password });
    setLoading(false);
    if (error) {
      toast.error(error.message || "Sign in failed. Check your email and password.");
      return;
    }
    clearApiToken();
    toast.success("Welcome back to PizzaHub!");
    const role = (data?.user as any)?.role as string | undefined;
    router.push(callbackUrl || dashboardPathFor(role));
    router.refresh();
  };

  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-14">
      <Card>
        <CardHeader className="items-center text-center">
          <Pizza className="h-10 w-10 text-orange-600" />
          <CardTitle className="text-2xl">Sign In</CardTitle>
          <CardDescription>Welcome back — your pizza is waiting.</CardDescription>
        </CardHeader>
        <CardContent>
          {googleEnabled && (
            <>
              <GoogleButton onClick={handleGoogle} loading={googleLoading} disabled={loading} />
              <div className="my-4 flex items-center gap-3 text-xs text-stone-400"><span className="h-px flex-1 bg-stone-200 dark:bg-stone-700" />or<span className="h-px flex-1 bg-stone-200 dark:bg-stone-700" /></div>
            </>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" required placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" required placeholder="••••••••" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? <><Loader2 className="animate-spin" /> Signing in…</> : "Sign In"}
            </Button>
          </form>
          <p className="mt-4 text-center text-sm text-stone-500">
            New to PizzaHub? <Link href="/sign-up" className="font-semibold text-orange-600 hover:underline">Create an account</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default function SignInPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-md px-4 py-14"><Skeleton className="h-96 w-full" /></div>}>
      <SignInInner />
    </Suspense>
  );
}
