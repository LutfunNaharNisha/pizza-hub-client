"use client";

import { Button } from "@/components/ui/button";
import { AlertTriangle, Home, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Error({ error, reset }) {
	const router = useRouter();

	useEffect(() => {
		console.error("Application error:", error);
	}, [error]);

	return (
		<main className="min-h-screen bg-[#fffaf5] flex items-center justify-center px-6 py-16">
			<div className="max-w-xl w-full text-center">
				<div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-red-100">
					<AlertTriangle
						size={48}
						strokeWidth={1.5}
						className="text-red-500"
					/>
				</div>

				<p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-red-500">
					Something went wrong
				</p>

				<h1 className="text-3xl sm:text-4xl font-black text-gray-900">
					Oops! Something went wrong.
				</h1>

				<p className="mx-auto mt-4 max-w-md leading-7 text-gray-500">
					We couldn&apos;t complete your request. Don&apos;t worry,
					your PizzaHub experience isn&apos;t ruined. Please try
					again.
				</p>

				<div className="mt-9 flex flex-col sm:flex-row justify-center gap-3">
					<Button
						onClick={() => reset()}
						className="h-12 rounded-full bg-orange-500 px-7 hover:bg-orange-600"
					>
						<RefreshCw className="mr-2 h-4 w-4" />
						Try Again
					</Button>

					<Button
						asChild
						variant="outline"
						className="h-12 rounded-full px-7 flex items-center gap-2"
					>
						<Link
							href="/"
							className="flex items-center gap-1"
						>
							<Home className="mr-2 h-4 w-4 shrink-0" />
							Back to Home
						</Link>
					</Button>
				</div>

				<p className="mt-12 text-sm text-gray-400">
					Thanks for your patience. The PizzaHub team is on it!
				</p>
			</div>
		</main>
	);
}
