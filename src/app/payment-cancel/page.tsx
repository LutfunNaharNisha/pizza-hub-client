"use client";

import Link from "next/link";
import { XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PaymentCancelPage() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <XCircle className="h-16 w-16 text-red-500" />
      <h1 className="mt-4 text-3xl font-extrabold">Payment Cancelled</h1>
      <p className="mt-2 text-stone-500">No charge was made. You can upgrade to Premium whenever you&apos;re ready.</p>
      <div className="mt-6 flex gap-3">
        <Link href="/dashboard/vendor/subscription"><Button>Try Again</Button></Link>
        <Link href="/dashboard/vendor"><Button variant="outline">Vendor Dashboard</Button></Link>
      </div>
    </div>
  );
}
