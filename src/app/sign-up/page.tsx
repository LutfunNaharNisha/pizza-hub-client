"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2, Pizza, Store, User, X } from "lucide-react";
import { toast } from "sonner";
import { signUp, signIn } from "@/lib/auth-client";
import { clearApiToken } from "@/lib/api";
import { dashboardPathFor } from "@/lib/constants";
import { uploadImage } from "@/lib/upload";
import { cn } from "@/lib/utils";
import { GoogleButton } from "@/components/GoogleButton";
import { SafeImage } from "@/components/SafeImage";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const passwordValid = (p: string) => p.length >= 6 && /[a-z]/.test(p) && /[A-Z]/.test(p);

export default function SignUpPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "", businessName: "" });
  const [role, setRole] = useState<"customer" | "vendor">("customer");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [googleEnabled, setGoogleEnabled] = useState(false);

  useEffect(() => {
    fetch("/api/public-config", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => setGoogleEnabled(Boolean(d?.google)))
      .catch(() => setGoogleEnabled(false));
  }, []);

  const handleGoogle = async () => {
    setGoogleLoading(true);
    const { error } = await signIn.social({ provider: "google", callbackURL: "/dashboard" });
    if (error) {
      toast.error(error.message || "Google sign-up failed");
      setGoogleLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passwordValid(form.password)) {
      toast.error("Password must be at least 6 characters with one uppercase and one lowercase letter.");
      return;
    }
    setLoading(true);
    try {
      let image: string | undefined;
      if (imageFile) {
        try {
          image = await uploadImage(imageFile);
        } catch {
          toast.error("Profile image upload failed — continuing without it.");
        }
      }
      const { data, error } = await signUp.email({
        name: form.name,
        email: form.email,
        password: form.password,
        image,
        role,
        ...(role === "vendor" ? { businessName: form.businessName } : {}),
      } as any);
      if (error) {
        toast.error(error.message || "Sign up failed. Please try again.");
        return;
      }
      clearApiToken();
      toast.success("Account created! Welcome to PizzaHub.");
      const r = (data?.user as any)?.role as string | undefined;
      router.push(dashboardPathFor(r || role));
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-14">
      <Card>
        <CardHeader className="items-center text-center">
          <Pizza className="h-10 w-10 text-orange-600" />
          <CardTitle className="text-2xl">Create Account</CardTitle>
          <CardDescription>Join PizzaHub as a customer or a restaurant vendor.</CardDescription>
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
              <Label>Account Role</Label>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={() => setRole("customer")} className={cn("flex items-center justify-center gap-2 rounded-md border px-3 py-2.5 text-sm font-medium", role === "customer" ? "border-orange-600 bg-orange-50 text-orange-700 dark:bg-orange-950/40" : "border-stone-300 dark:border-stone-700")}>
                  <User className="h-4 w-4" /> Customer
                </button>
                <button type="button" onClick={() => setRole("vendor")} className={cn("flex items-center justify-center gap-2 rounded-md border px-3 py-2.5 text-sm font-medium", role === "vendor" ? "border-orange-600 bg-orange-50 text-orange-700 dark:bg-orange-950/40" : "border-stone-300 dark:border-stone-700")}>
                  <Store className="h-4 w-4" /> Vendor
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" required placeholder="Your full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            {role === "vendor" && (
              <div className="space-y-2">
                <Label htmlFor="businessName">Restaurant / Business Name</Label>
                <Input id="businessName" placeholder="e.g. Tony's Slice House" value={form.businessName} onChange={(e) => setForm({ ...form, businessName: e.target.value })} />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" required placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" required placeholder="Create a password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
              <ul className="space-y-1 rounded-lg border border-stone-200 bg-stone-50 p-3 text-xs dark:border-stone-800 dark:bg-stone-900" aria-label="Password requirements">
                {[
                  { label: "At least 6 characters", ok: form.password.length >= 6 },
                  { label: "One uppercase letter (A–Z)", ok: /[A-Z]/.test(form.password) },
                  { label: "One lowercase letter (a–z)", ok: /[a-z]/.test(form.password) },
                ].map((rule) => (
                  <li key={rule.label} className={cn("flex items-center gap-2 transition-colors", rule.ok ? "text-green-600 dark:text-green-400" : "text-stone-400")}>
                    {rule.ok ? <Check className="h-3.5 w-3.5 shrink-0" /> : <X className="h-3.5 w-3.5 shrink-0" />}
                    {rule.label}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-2">
              <Label htmlFor="image">Profile Image (optional)</Label>
              <Input
                id="image" type="file" accept="image/*"
                onChange={(e) => {
                  const f = e.target.files?.[0] || null;
                  setImageFile(f);
                  setPreview(f ? URL.createObjectURL(f) : "");
                }}
              />
              {preview && (
                // eslint-disable-next-line @next/next/no-img-element
                <SafeImage src={preview} alt="Profile preview" width={64} height={64} className="h-16 w-16 rounded-full object-cover ring-2 ring-orange-100 dark:ring-stone-700" />
              )}
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? <><Loader2 className="animate-spin" /> Creating account…</> : "Sign Up"}
            </Button>
          </form>
          <p className="mt-4 text-center text-sm text-stone-500">
            Already have an account? <Link href="/sign-in" className="font-semibold text-orange-600 hover:underline">Sign In</Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
