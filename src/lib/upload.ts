"use client";

/**
 * Uploads an image file to ImgBB and returns the hosted URL.
 * If no ImgBB key is configured (or the upload fails), falls back to a
 * data URL so the flow never hard-breaks in environments without a key.
 */
export async function uploadImage(file: File): Promise<string> {
  const key = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
  if (key) {
    try {
      const form = new FormData();
      form.append("image", file);
      const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, { method: "POST", body: form });
      const data = await res.json().catch(() => ({}));
      const url = data?.data?.url;
      if (res.ok && url) return url as string;
      throw new Error(data?.error?.message || "ImgBB upload failed");
    } catch {
      // fall through to data URL fallback
    }
  }
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read the selected image"));
    reader.readAsDataURL(file);
  });
}
