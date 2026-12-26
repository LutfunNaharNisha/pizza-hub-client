import Link from "next/link";
import { Pizza } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <Pizza className="h-16 w-16 text-orange-500" />
      <h1 className="mt-4 text-4xl font-extrabold">404 — Slice Not Found</h1>
      <p className="mt-2 text-stone-500">The page you&apos;re looking for has been eaten or never existed.</p>
      <div className="mt-6 flex gap-3">
        <Link href="/" className="inline-flex h-10 items-center rounded-md bg-orange-600 px-4 text-sm font-medium text-white hover:bg-orange-700">
          Go Home
        </Link>
        <Link href="/menu">
          <Button variant="outline">Browse Menu</Button>
        </Link>
      </div>
    </div>
  );
}
