import { Button } from "@/components/ui/button";
import { ArrowLeft, Home, Pizza } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
	return (
		<main className="min-h-screen bg-[#fffaf5] flex items-center justify-center px-6 py-16">
			<div className="max-w-2xl w-full text-center">
				<div className="relative mx-auto mb-8 flex h-48 w-48 items-center justify-center rounded-full bg-orange-100">
					<div className="absolute inset-4 rounded-full border-2 border-dashed border-orange-300" />
					<Pizza
						size={100}
						strokeWidth={1.2}
						className="text-orange-500 rotate-[-15deg]"
					/>
					<span className="absolute -right-2 top-5 rounded-full bg-orange-500 px-4 py-2 text-sm font-bold text-white shadow-lg">
						Oops!
					</span>
				</div>

				<p className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-orange-500">
					Page not found
				</p>

				<h1 className="text-7xl sm:text-8xl font-black tracking-tight text-gray-900">
					404
				</h1>

				<h2 className="mt-4 text-2xl sm:text-3xl font-bold text-gray-800">
					Looks like this page is missing!
				</h2>

				<p className="mx-auto mt-4 max-w-md text-gray-500 leading-7">
					Even the best pizza chefs sometimes lose an ingredient. The
					page you&apos;re looking for may have been moved or
					doesn&apos;t exist.
				</p>

				<div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
					<Button
						asChild
						className="h-12 rounded-full bg-orange-500 px-7 hover:bg-orange-600"
					>
						<Link
							href="/"
							className="flex items-center gap-1"
						>
							<Home className="mr-2 h-4 w-4 shrink-0" />
							Back to Home
						</Link>
					</Button>

					<Button
						variant="outline"
						onClick={() => window.history.back()}
						className="h-12 rounded-full border-gray-300 px-7"
					>
						<ArrowLeft className="mr-2 h-4 w-4 shrink-0" />
						Go Back
					</Button>
				</div>

				<p className="mt-12 text-sm text-gray-400">
					Hungry? Let&apos;s get you back to PizzaHub!
				</p>
			</div>
		</main>
	);
}
