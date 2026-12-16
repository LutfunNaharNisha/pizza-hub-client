import { Button } from "@/components/ui/button";
import { Home, Pizza, Search } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
	return (
		<main className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-background px-4 py-16 text-foreground">
			{/* Background Decorations */}
			<div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-primary/5 blur-3xl" />
			<div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />

			<div className="relative z-10 w-full max-w-xl text-center">
				{/* Pizza Icon */}
				<div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/10 text-primary">
					<Pizza className="h-11 w-11" />
				</div>

				{/* 404 */}
				<h1 className="text-8xl font-extrabold tracking-tighter text-primary sm:text-9xl">
					404
				</h1>

				<p className="mb-3 mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
					Lost in the kitchen?
				</p>

				<h2 className="mb-4 text-2xl font-bold tracking-tight sm:text-3xl">
					Oops! This page is missing.
				</h2>

				<p className="mx-auto mb-8 max-w-md text-sm leading-7 text-muted-foreground sm:text-base">
					Looks like this page is off the menu. It may have been
					moved, removed, or the link might be incorrect.
				</p>

				{/* Actions */}
				<div className="flex flex-col justify-center gap-3 sm:flex-row">
					<Button
						asChild
						className="h-12 gap-2 bg-primary px-6 text-primary-foreground hover:opacity-90"
					>
						<Link
							href="/"
							className="flex items-center gap-2"
						>
							<Home className="h-4 w-4 shrink-0" />
							Back to Home
						</Link>
					</Button>

					<Button
						asChild
						variant="outline"
						className="h-12 gap-2 border-border px-6 hover:bg-accent"
					>
						<Link
							href="/menu"
							className="flex items-center gap-2"
						>
							<Search className="h-4 w-4 shrink-0" />
							Explore Menu
						</Link>
					</Button>
				</div>

				<p className="mt-10 text-xs text-muted-foreground">
					Hungry? Let&apos;s get you back to something delicious!
				</p>
			</div>
		</main>
	);
}
