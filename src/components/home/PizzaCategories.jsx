import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Pizza } from "lucide-react";

export default function PizzaCategories({ categories = [] }) {
	return (
		<section className="bg-background py-16 text-foreground sm:py-20">
			<div className="container-shell">
				{/* Section Heading */}
				<div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
					<div>
						<span className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
							<Pizza className="h-3.5 w-3.5" />
							Explore Our Menu
						</span>

						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
							Explore by{" "}
							<span className="text-primary">Categories</span>
						</h2>

						<p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
							From classic favorites to gourmet creations,
							discover something delicious for every craving.
						</p>
					</div>

					<Link
						href="/menu"
						className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary transition-opacity hover:opacity-75"
					>
						View All Categories
						<ArrowUpRight className="h-4 w-4" />
					</Link>
				</div>

				{/* Category Grid */}
				{categories.length > 0 ? (
					<div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 xl:grid-cols-6">
						{categories.map((category) => (
							<Link
								key={category.slug}
								href={`/menu?category=${encodeURIComponent(category.slug)}`}
								className="group relative isolate aspect-4/5 overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
							>
								{/* Category Image */}
								{category.image ? (
									<Image
										src={category.image}
										alt={category.name}
										fill
										sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
										className="object-cover transition-transform duration-700 group-hover:scale-110"
									/>
								) : (
									<div className="absolute inset-0 flex items-center justify-center bg-muted text-muted-foreground">
										<Pizza className="h-12 w-12" />
									</div>
								)}

								{/* Image Overlay */}
								<div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/20 to-black/5 transition-colors duration-300 group-hover:from-black/90" />

								{/* Top Icon */}
								<div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/25 text-white backdrop-blur-md transition-all duration-300 group-hover:rotate-45 group-hover:bg-primary">
									<ArrowUpRight className="h-4 w-4" />
								</div>

								{/* Category Content */}
								<div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
									<h3 className="text-sm font-bold leading-snug text-white sm:text-base">
										{category.name}
									</h3>

									<p className="mt-1 text-[11px] text-white/75 sm:text-xs">
										{category.description}
									</p>

									<div className="mt-3 h-0.5 w-8 rounded-full bg-primary transition-all duration-300 group-hover:w-14" />
								</div>
							</Link>
						))}
					</div>
				) : (
					<div className="rounded-2xl border border-dashed border-border bg-card px-5 py-14 text-center">
						<div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
							<Pizza className="h-7 w-7" />
						</div>

						<h3 className="text-lg font-semibold">
							No categories available
						</h3>

						<p className="mt-2 text-sm text-muted-foreground">
							Our menu categories will be available soon.
						</p>
					</div>
				)}
			</div>
		</section>
	);
}
