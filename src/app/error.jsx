"use client";

import { Button } from "@/components/ui/button";
import { AlertTriangle, Home, RefreshCw } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

export default function Error({ error, reset }) {
	useEffect(() => {
		console.error("Application error:", error);
	}, [error]);

	return (
		<main className="flex min-h-[80vh] items-center justify-center bg-background px-4 py-16 text-foreground">
			<div className="w-full max-w-lg text-center">
				{/* Error Icon */}
				<div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10 text-destructive">
					<AlertTriangle className="h-10 w-10" />
				</div>

				<p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
					Something went wrong
				</p>

				<h1 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl">
					Oops! An unexpected error occurred.
				</h1>

				<p className="mx-auto mb-8 max-w-md text-sm leading-7 text-muted-foreground sm:text-base">
					We couldn&apos;t complete your request. Something unexpected
					happened. Please try again or return to the homepage.
				</p>

				{/* Actions */}
				<div className="flex flex-col justify-center gap-3 sm:flex-row">
					<Button
						onClick={() => reset()}
						className="h-12 gap-2 bg-primary px-6 text-primary-foreground hover:opacity-90 flex items-center"
					>
						<RefreshCw className="h-4 w-4 shrink-0" />
						Try Again
					</Button>

					<Button
						asChild
						variant="outline"
						className="h-12 gap-2 border-border px-6 hover:bg-accent"
					>
						<Link
							href="/"
							className="flex items-center gap-2"
						>
							<Home className="h-4 w-4 shrink-0" />
							Back to Home
						</Link>
					</Button>
				</div>

				{/* Development Error Details */}
				{process.env.NODE_ENV === "development" && error?.message && (
					<div className="mt-10 rounded-xl border border-border bg-card p-4 text-left">
						<p className="mb-2 text-sm font-semibold text-foreground">
							Development Error
						</p>
						<p className="wrap-break-word text-xs leading-6 text-muted-foreground">
							{error.message}
						</p>
					</div>
				)}
			</div>
		</main>
	);
}
