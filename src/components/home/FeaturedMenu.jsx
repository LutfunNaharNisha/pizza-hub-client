import { ArrowRight, MapPin, Store, Utensils } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function formatPrice(price) {
	return new Intl.NumberFormat("en-BD", {
		style: "currency",
		currency: "BDT",
		maximumFractionDigits: 0,
	}).format(price || 0);
}

export default function FeaturedMenu({ items = [] }) {
	// Display only approved and active items.
	const featuredItems = items
		.filter(
			(item) =>
				item.approvalStatus === "approved" && item.status === "active",
		)
		.slice(0, 6);

	return (
		<section className="bg-background py-16 text-foreground sm:py-20">
			<div className="container-shell">
				{/* Section Heading */}
				<div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
					<div>
						<span className="mb-3 inline-block rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
							Fresh & Delicious
						</span>

						<h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
							Featured{" "}
							<span className="text-primary">Menu Items</span>
						</h2>

						<p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
							Discover delicious dishes from our trusted
							restaurant partners. Find your next favorite meal at
							PizzaHub.
						</p>
					</div>

					<Link
						href="/menu"
						className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary transition-opacity hover:opacity-75"
					>
						Explore All Menu
						<ArrowRight className="h-4 w-4" />
					</Link>
				</div>

				{/* Menu Grid */}
				{featuredItems.length > 0 ? (
					<div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:gap-7">
						{featuredItems.map((item) => (
							<article
								key={item._id}
								className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
							>
								{/* Food Image */}
								<div className="relative aspect-16/10 overflow-hidden bg-muted">
									{item.image ? (
										<Image
											src={item.image}
											alt={item.name}
											fill
											sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
											className="object-cover transition-transform duration-500 group-hover:scale-105"
										/>
									) : (
										<div className="flex h-full items-center justify-center text-muted-foreground">
											<Utensils className="h-12 w-12" />
										</div>
									)}

									<span className="absolute left-4 top-4 z-10 rounded-full bg-background/90 px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm backdrop-blur">
										{item.category || "Uncategorized"}
									</span>

									<div className="absolute bottom-4 right-4 z-10 rounded-lg bg-primary px-3 py-2 text-sm font-bold text-primary-foreground shadow-md">
										{formatPrice(item.price)}
									</div>
								</div>

								{/* Card Content */}
								<div className="p-5">
									<h3 className="line-clamp-1 text-lg font-bold text-card-foreground transition-colors group-hover:text-primary">
										{item.name}
									</h3>

									{/* Location */}
									<div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
										<MapPin className="h-4 w-4 shrink-0 text-primary" />
										<span className="line-clamp-1">
											{[
												item.restaurant?.area,
												item.restaurant?.city,
											]
												.filter(Boolean)
												.join(", ") ||
												item.location ||
												"Location unavailable"}
										</span>
									</div>

									{/* Vendor Information */}
									<div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4">
										<div className="flex min-w-0 items-center gap-2.5">
											<div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-accent text-accent-foreground">
												{item.vendor?.image ? (
													<Image
														src={item.vendor.image}
														alt={
															item.vendor.name ||
															"Vendor"
														}
														width={36}
														height={36}
														className="h-full w-full object-cover"
													/>
												) : (
													<Store className="h-4 w-4" />
												)}
											</div>

											<div className="min-w-0">
												<p className="truncate text-xs text-muted-foreground">
													Restaurant
												</p>
												<p className="truncate text-sm font-semibold text-card-foreground">
													{item.vendor?.name ||
														"PizzaHub Partner"}
												</p>
											</div>
										</div>

										<Link
											href={`/menu/${item._id}`}
											className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-primary/10 px-3.5 py-2 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
										>
											View Details
											<ArrowRight className="h-3.5 w-3.5" />
										</Link>
									</div>
								</div>
							</article>
						))}
					</div>
				) : (
					<div className="rounded-2xl border border-dashed border-border bg-card px-5 py-16 text-center">
						<div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
							<Utensils className="h-7 w-7" />
						</div>

						<h3 className="text-lg font-semibold text-card-foreground">
							No featured items available
						</h3>

						<p className="mt-2 text-sm text-muted-foreground">
							Our delicious menu items will appear here soon.
						</p>

						<Link
							href="/menu"
							className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:opacity-75"
						>
							Browse Menu
							<ArrowRight className="h-4 w-4" />
						</Link>
					</div>
				)}
			</div>
		</section>
	);
}
