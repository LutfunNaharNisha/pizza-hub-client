import Image from "next/image";
import Link from "next/link";

import { Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="bg-zinc-950 text-white">
			<div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
				<div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
					{/* Brand */}
					<div className="space-y-5">
						<Link
							href="/"
							className="inline-flex items-center gap-2"
						>
							<Image
								src="/Logo.png"
								alt="PizzaHub Logo"
								width={45}
								height={45}
								className="object-contain"
							/>

							<span className="text-2xl font-extrabold">
								Pizza<span className="text-red-500">Hub</span>
							</span>
						</Link>

						<p className="max-w-xs text-sm leading-7 text-zinc-400">
							Your favorite pizzas, delivered with love. Discover
							delicious meals, explore local vendors, and enjoy a
							better food ordering experience with PizzaHub.
						</p>

						<div className="flex items-center gap-3">
							<a
								href="https://facebook.com"
								target="_blank"
								rel="noopener noreferrer"
								aria-label="Facebook"
								className="rounded-full bg-zinc-800 p-2.5 transition hover:bg-primary"
							>
								<FaFacebookF size={18} />
							</a>

							<a
								href="https://instagram.com"
								target="_blank"
								rel="noopener noreferrer"
								aria-label="Instagram"
								className="rounded-full bg-zinc-800 p-2.5 transition hover:bg-primary"
							>
								<FaInstagram size={18} />
							</a>

							<a
								href="https://youtube.com"
								target="_blank"
								rel="noopener noreferrer"
								aria-label="YouTube"
								className="rounded-full bg-zinc-800 p-2.5 transition hover:bg-primary"
							>
								<FaYoutube size={18} />
							</a>
						</div>
					</div>

					{/* Quick Links */}
					<div>
						<h3 className="mb-6 text-lg font-bold">Quick Links</h3>

						<ul className="space-y-4 text-sm text-zinc-400">
							<li>
								<Link
									href="/"
									className="transition hover:text-red-500"
								>
									Home
								</Link>
							</li>
							<li>
								<Link
									href="/menu"
									className="transition hover:text-red-500"
								>
									Browse Menu
								</Link>
							</li>
							<li>
								<Link
									href="/about"
									className="transition hover:text-red-500"
								>
									About Us
								</Link>
							</li>
							<li>
								<Link
									href="/contact"
									className="transition hover:text-red-500"
								>
									Contact Us
								</Link>
							</li>
							<li>
								<Link
									href="/register"
									className="transition hover:text-red-500"
								>
									Become a Vendor
								</Link>
							</li>
						</ul>
					</div>

					{/* Customer Support */}
					<div>
						<h3 className="mb-6 text-lg font-bold">
							Customer Support
						</h3>

						<ul className="space-y-4 text-sm text-zinc-400">
							<li>
								<Link
									href="/faq"
									className="transition hover:text-red-500"
								>
									FAQs
								</Link>
							</li>
							<li>
								<Link
									href="/privacy"
									className="transition hover:text-red-500"
								>
									Privacy Policy
								</Link>
							</li>
							<li>
								<Link
									href="/terms"
									className="transition hover:text-red-500"
								>
									Terms & Conditions
								</Link>
							</li>
							<li>
								<Link
									href="/contact"
									className="transition hover:text-red-500"
								>
									Help Center
								</Link>
							</li>
						</ul>
					</div>

					{/* Contact */}
					<div>
						<h3 className="mb-6 text-lg font-bold">Get in Touch</h3>

						<ul className="space-y-5 text-sm text-zinc-400">
							<li className="flex items-start gap-3">
								<Mail className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
								<a
									href="mailto:support@pizzahub.com"
									className="transition hover:text-red-500"
								>
									support@pizzahub.com
								</a>
							</li>

							<li className="flex items-start gap-3">
								<Phone className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
								<a
									href="tel:+8801700000000"
									className="transition hover:text-red-500"
								>
									+880 1700-000000
								</a>
							</li>

							<li className="flex items-start gap-3">
								<MapPin className="mt-0.5 h-5 w-5 shrink-0 text-red-500" />
								<span>Bangladesh</span>
							</li>
						</ul>
					</div>
				</div>

				{/* Bottom Section */}
				<div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-800 pt-7 text-center sm:flex-row">
					<p className="text-sm text-zinc-500">
						© {currentYear} PizzaHub. All rights reserved.
					</p>

					<p className="text-sm text-zinc-500">
						Made with <span className="text-red-500">♥</span> for
						pizza lovers.
					</p>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
