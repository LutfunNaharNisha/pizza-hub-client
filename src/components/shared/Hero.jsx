"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Utensils } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
	return (
		<section className="relative isolate flex min-h-162.5 items-center justify-center overflow-hidden bg-neutral-950 px-5 py-24 sm:min-h-175 sm:px-8 lg:min-h-187.5">
			{/* Background Image */}
			<Image
				src="/hero_bg.jpeg"
				alt="Delicious food served fresh"
				fill
				priority
				sizes="100vw"
				className="object-cover object-center"
			/>

			{/* Dark Overlay */}
			<div className="absolute inset-0 bg-black/60" />
			<div className="absolute inset-0 bg-linear-to-r from-black/75 via-black/45 to-black/30" />

			{/* Hero Content */}
			<div className="relative z-10 mx-auto w-full max-w-5xl text-center">
				{/* Top Badge */}
				<motion.div
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.7 }}
					className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-medium text-white backdrop-blur-md"
				>
					<Utensils
						size={16}
						className="text-orange-400"
					/>
					<span>Freshly Made. Happily Delivered.</span>
				</motion.div>

				{/* Animated Heading */}
				<motion.h1
					initial={{ opacity: 0, y: 40 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.9, delay: 0.2 }}
					className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
				>
					Cravings Don&apos;t Wait.
					<span className="mt-2 block text-orange-400">
						Neither Should You.
					</span>
				</motion.h1>

				{/* Animated Subtitle */}
				<motion.p
					initial={{ opacity: 0, y: 25 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.5 }}
					className="mx-auto mt-7 max-w-2xl text-base leading-7 text-gray-200 sm:text-lg sm:leading-8"
				>
					From cheesy pizzas to mouthwatering favorites, discover
					delicious food and get your next meal delivered straight to
					your door.
				</motion.p>

				{/* Animated Buttons */}
				<motion.div
					initial={{ opacity: 0, y: 25 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ duration: 0.8, delay: 0.8 }}
					className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row"
				>
					<Button
						asChild
						size="lg"
						className="h-12 w-full rounded-full bg-primary px-8 text-base font-semibold text-white shadow-lg shadow-red-600/20 transition-all hover:scale-105 hover:opacity-90 sm:w-auto"
					>
						<Link
							href="/menu"
							className="flex items-center gap-2"
						>
							Explore Menu
							<ArrowRight className="ml-2 h-5 w-5 shrink-0" />
						</Link>
					</Button>

					<Button
						asChild
						size="lg"
						variant="outline"
						className="h-12 w-full rounded-full border-white/50 bg-white/10 px-8 text-base font-semibold text-white backdrop-blur-sm transition-all hover:scale-105 hover:bg-white hover:text-gray-900 sm:w-auto"
					>
						<Link href="/register">Get Started</Link>
					</Button>
				</motion.div>

				{/* Bottom Tagline */}
				<motion.p
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					transition={{ duration: 1, delay: 1.1 }}
					className="mt-12 text-xs font-medium uppercase tracking-[0.25em] text-white/65 sm:text-sm"
				>
					Good Food. Great Mood. Every Time.
				</motion.p>
			</div>
		</section>
	);
};

export default Hero;
