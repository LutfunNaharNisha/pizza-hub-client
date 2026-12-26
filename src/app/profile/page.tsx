"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { apiFetch } from "@/lib/api";
import { authClient, useSession } from "@/lib/auth-client";
import { useAuthProfile } from "@/lib/hooks";
import { uploadImage } from "@/lib/upload";
import type { Profile } from "@/lib/types";
import { SafeImage } from "@/components/SafeImage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageLoader } from "@/components/ui/skeleton";

export default function ProfilePage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const { profile, refresh } = useAuthProfile();
  const [form, setForm] = useState({ name: "", businessName: "" });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isPending && !session) router.replace("/sign-in?callbackUrl=%2Fprofile");
  }, [isPending, session, router]);

  useEffect(() => {
    if (profile) setForm({ name: profile.name || "", businessName: profile.businessName || "" });
  }, [profile]);

  if (isPending || !session) return <PageLoader label="Loading profile…" />;
  if (!profile) return <PageLoader label="Loading profile…" />;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      let image: string | undefined;
      if (imageFile) {
        try { image = await uploadImage(imageFile); }
        catch { toast.error("Image upload failed — keeping your current image."); }
      }
      const updated = await apiFetch<Profile>("/api/users/me/profile", {
        method: "PUT",
        body: {
          name: form.name,
          ...(profile.role === "vendor" ? { businessName: form.businessName } : {}),
          ...(image ? { image } : {}),
        },
      });
      // Keep the Better Auth session (navbar name/avatar) in sync too.
      await (authClient as any).updateUser({ name: updated.name, ...(image ? { image } : {}) }).catch(() => {});
      toast.success("Profile updated successfully");
      await refresh();
    } catch (err: any) {
      toast.error(err.message || "Could not update profile");
    } finally {
      setSaving(false);
    }
  };

  const preview = imageFile ? URL.createObjectURL(imageFile) : profile.image;

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-3xl font-extrabold">Profile Settings</h1>
      <p className="mt-1 text-stone-500">Update your public profile. Role and subscription cannot be changed here.</p>

      <Card className="mt-6">
        <CardHeader className="flex-row items-center gap-4">
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <SafeImage src={preview || ""} alt={profile.name} width={64} height={64} className="h-16 w-16 rounded-full object-cover ring-2 ring-orange-100 dark:ring-stone-700" />
          ) : (
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-orange-600 text-xl font-bold text-white">
              {profile.name?.charAt(0)?.toUpperCase()}
            </span>
          )}
          <div>
            <CardTitle>{profile.name}</CardTitle>
            <div className="mt-1 flex gap-2">
              <Badge className="capitalize">{profile.role}</Badge>
              {profile.role === "vendor" && (
                <Badge className={profile.subscriptionPlan === "premium" ? "bg-amber-500 text-white border-amber-500" : ""}>
                  {profile.subscriptionPlan} plan
                </Badge>
              )}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            {profile.role === "vendor" && (
              <div className="space-y-2">
                <Label htmlFor="businessName">Restaurant / Business Name</Label>
                <Input id="businessName" value={form.businessName} onChange={(e) => setForm({ ...form, businessName: e.target.value })} />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={profile.email} disabled />
            </div>
            <div className="space-y-2">
              <Label htmlFor="image">Profile Image (optional)</Label>
              <Input id="image" type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} />
            </div>
            <Button type="submit" disabled={saving}>
              {saving ? <><Loader2 className="animate-spin" /> Saving…</> : "Save Changes"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
