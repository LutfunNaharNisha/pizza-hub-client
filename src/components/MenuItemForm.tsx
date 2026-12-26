"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { CATEGORIES } from "@/lib/constants";
import { uploadImage } from "@/lib/upload";
import type { MenuItem } from "@/lib/types";
import { SafeImage } from "@/components/SafeImage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export function MenuItemForm({
  initial,
  submitLabel,
  onSubmit,
}: {
  initial?: MenuItem | null;
  submitLabel: string;
  onSubmit: (payload: { itemName: string; category: string; description: string; price: number; location: string; images: string[] }) => Promise<void>;
}) {
  const [form, setForm] = useState({
    itemName: initial?.itemName || "",
    category: initial?.category || CATEGORIES[0],
    description: initial?.description || "",
    price: initial ? String(initial.price) : "",
    location: initial?.location || "",
  });
  const [file, setFile] = useState<File | null>(null);
  const [existingImages, setExistingImages] = useState<string[]>(initial?.images?.length ? initial.images : initial?.image ? [initial.image] : []);
  const [saving, setSaving] = useState(false);

  const preview = file ? URL.createObjectURL(file) : existingImages[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.itemName.trim()) return toast.error("Item name is required");
    if (!form.description.trim()) return toast.error("Description is required");
    if (!(Number(form.price) > 0)) return toast.error("Enter a valid price");
    if (!form.location.trim()) return toast.error("Location is required");
    if (!file && !existingImages.length) return toast.error("Item image is required");
    setSaving(true);
    try {
      let images = existingImages;
      if (file) {
        try {
          const url = await uploadImage(file);
          images = [url, ...existingImages.filter((x) => x !== url)];
        } catch {
          toast.error("Image upload failed. Please try another image.");
          return;
        }
      }
      await onSubmit({ ...form, price: Number(form.price), images });
    } catch (err: any) {
      toast.error(err.message || "Could not save menu item");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="itemName">Item Name</Label>
        <Input id="itemName" required placeholder="e.g. Margherita Special" value={form.itemName} onChange={(e) => setForm({ ...form, itemName: e.target.value })} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select id="category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="price">Price (USD)</Label>
          <Input id="price" type="number" min="0.01" step="0.01" required placeholder="12.99" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="location">Location (area / city)</Label>
        <Input id="location" required placeholder="e.g. Downtown" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea id="description" required placeholder="Fresh mozzarella, San Marzano tomatoes, basil…" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="itemImage">Item Image {initial ? "(optional — keep current or upload a new one)" : "(required, uploaded via ImgBB)"}</Label>
        <Input id="itemImage" type="file" accept="image/*" required={!initial} onChange={(e) => setFile(e.target.files?.[0] || null)} />
        {preview && (
          // eslint-disable-next-line @next/next/no-img-element
          <SafeImage src={preview} alt="Item preview" width={720} height={540} className="aspect-[4/3] w-full rounded-xl bg-orange-50 object-cover shadow-sm dark:bg-stone-800 sm:w-72" />
        )}
      </div>
      <Button type="submit" disabled={saving}>
        {saving ? <><Loader2 className="animate-spin" /> Saving…</> : submitLabel}
      </Button>
    </form>
  );
}
