"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import {
	ArrowRight,
	Eye,
	EyeOff,
	Lock,
	Mail,
	Pizza,
	ShoppingBag,
	Store,
	User,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-hot-toast";
import { FcGoogle } from "react-icons/fc";

export default function RegisterPage() {
	const router = useRouter();

	const [showPassword, setShowPassword] = useState(false);
	const [loading, setLoading] = useState(false);
	const [role, setRole] = useState("customer");

	const [formData, setFormData] = useState({
		name: "",
		email: "",
		password: "",
	});

	const handleChange = (e) => {
		setFormData((prev) => ({
			...prev,
			[e.target.name]: e.target.value,
		}));
	};

	const validatePassword = (password) => {
		return (
			password.length >= 6 &&
			/[A-Z]/.test(password) &&
			/[a-z]/.test(password)
		);
	};

	const redirectByRole = async () => {
		const session = await authClient.getSession();
		const userRole = session?.data?.user?.role;

		if (userRole === "admin") {
			router.replace("/admin/dashboard");
		} else if (userRole === "vendor") {
			router.replace("/vendor/dashboard");
		} else {
			router.replace("/");
		}

		router.refresh();
	};

	const handleSubmit = async (e) => {
		e.preventDefault();

		if (!validatePassword(formData.password)) {
			toast.error(
				"Password must contain at least 6 characters, one uppercase and one lowercase letter.",
			);
			return;
		}

		setLoading(true);

		try {
			const { data, error } = await authClient.signUp.email({
				name: formData.name.trim(),
				email: formData.email.trim(),
				password: formData.password,
				role,
			});

			if (error) {
				toast.error(error.message || "Unable to create your account.");
				return;
			}

			if (!data) {
				toast.error("Account registration was unsuccessful.");
				return;
			}

			toast.success("Your account has been created successfully!");
			await redirectByRole();
		} catch (error) {
			toast.error(error.message || "Something went wrong.");
		} finally {
			setLoading(false);
		}
	};

	const handleGoogleSignUp = async () => {
		setLoading(true);

		try {
			const { error } = await authClient.signIn.social({
				provider: "google",
				callbackURL: "/auth/redirect",
			});

			if (error) {
				toast.error(error.message || "Google registration failed.");
				setLoading(false);
			}
		} catch (error) {
			toast.error(error.message || "Google authentication failed.");
			setLoading(false);
		}
	};

	return (
		<main className="min-h-screen bg-background px-4 py-8 sm:px-6 lg:px-10">
			<div className="mx-auto grid min-h-212.5 max-w-7xl overflow-hidden rounded-3xl border border-border bg-card shadow-xl lg:grid-cols-2">
				{/* Registration Form */}
				<section className="flex items-center justify-center px-5 py-10 sm:px-12 lg:px-16">
					<div className="w-full max-w-md">
						<Link
							href="/"
							className="mb-8 inline-flex items-center gap-2"
						>
							<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white">
								<Pizza size={25} />
							</span>
							<span className="text-2xl font-extrabold tracking-tight">
								Pizza<span className="text-primary">Hub</span>
							</span>
						</Link>

						<div className="mb-7">
							<p className="mb-2 text-sm font-semibold uppercase tracking-widest text-primary">
								Get started today
							</p>
							<h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
								Create your account
							</h1>
							<p className="mt-3 text-sm leading-6 text-muted-foreground">
								Join PizzaHub to order your favorite food or
								grow your restaurant business.
							</p>
						</div>

						<form
							onSubmit={handleSubmit}
							className="space-y-5"
						>
							<div className="space-y-2">
								<Label htmlFor="name">Full Name</Label>
								<div className="relative">
									<User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
									<Input
										id="name"
										name="name"
										placeholder="Enter your full name"
										value={formData.name}
										onChange={handleChange}
										className="h-12 pl-10"
										autoComplete="name"
										required
									/>
								</div>
							</div>

							<div className="space-y-2">
								<Label htmlFor="email">Email Address</Label>
								<div className="relative">
									<Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
									<Input
										id="email"
										name="email"
										type="email"
										placeholder="you@example.com"
										value={formData.email}
										onChange={handleChange}
										className="h-12 pl-10"
										autoComplete="email"
										required
									/>
								</div>
							</div>

							<div className="space-y-2">
								<Label htmlFor="password">Password</Label>
								<div className="relative">
									<Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
									<Input
										id="password"
										name="password"
										type={
											showPassword ? "text" : "password"
										}
										placeholder="Create a strong password"
										value={formData.password}
										onChange={handleChange}
										className="h-12 pl-10 pr-12"
										autoComplete="new-password"
										required
									/>
									<button
										type="button"
										onClick={() =>
											setShowPassword(!showPassword)
										}
										className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
										aria-label={
											showPassword
												? "Hide password"
												: "Show password"
										}
									>
										{showPassword ? (
											<EyeOff size={18} />
										) : (
											<Eye size={18} />
										)}
									</button>
								</div>
								<p className="text-xs text-muted-foreground">
									At least 6 characters, including one
									uppercase and one lowercase letter.
								</p>
							</div>

							{/* Account Role */}
							<div className="space-y-3">
								<Label>Select Account Type</Label>

								<div className="grid grid-cols-2 gap-3">
									<button
										type="button"
										onClick={() => setRole("customer")}
										className={`rounded-xl border p-4 text-left transition ${
											role === "customer"
												? "border-primary bg-primary/5 ring-1 ring-red-600"
												: "border-border hover:border-primary/40"
										}`}
									>
										<ShoppingBag
											className={`mb-3 h-6 w-6 ${
												role === "customer"
													? "text-primary"
													: "text-muted-foreground"
											}`}
										/>
										<span className="block text-sm font-bold">
											Customer
										</span>
										<span className="mt-1 block text-xs text-muted-foreground">
											Order delicious food
										</span>
									</button>

									<button
										type="button"
										onClick={() => setRole("vendor")}
										className={`rounded-xl border p-4 text-left transition ${
											role === "vendor"
												? "border-primary bg-primary/5 ring-1 ring-red-600"
												: "border-border hover:border-primary/40"
										}`}
									>
										<Store
											className={`mb-3 h-6 w-6 ${
												role === "vendor"
													? "text-primary"
													: "text-muted-foreground"
											}`}
										/>
										<span className="block text-sm font-bold">
											Vendor
										</span>
										<span className="mt-1 block text-xs text-muted-foreground">
											Manage your restaurant
										</span>
									</button>
								</div>
							</div>

							<Button
								type="submit"
								disabled={loading}
								className="h-12 w-full bg-primary text-base font-semibold hover:opacity-90"
							>
								{loading
									? "Creating Account..."
									: "Create Account"}
								{!loading && (
									<ArrowRight className="ml-2 h-4 w-4" />
								)}
							</Button>
						</form>

						<div className="relative my-6">
							<div className="absolute inset-0 flex items-center">
								<span className="w-full border-t border-border" />
							</div>
							<div className="relative flex justify-center text-xs uppercase">
								<span className="bg-card px-3 text-muted-foreground">
									Or continue with
								</span>
							</div>
						</div>

						<Button
							type="button"
							variant="outline"
							disabled={loading}
							onClick={handleGoogleSignUp}
							className="h-12 w-full gap-3 border-border font-medium hover:bg-accent"
						>
							<FcGoogle className="h-5 w-5" />
							Continue with Google
						</Button>

						<p className="mt-7 text-center text-sm text-muted-foreground">
							Already have an account?{" "}
							<Link
								href="/login"
								className="font-semibold text-primary hover:underline"
							>
								Sign In
							</Link>
						</p>

						<p className="mt-5 text-center text-xs text-muted-foreground">
							By creating an account, you agree to our Terms of
							Service and Privacy Policy.
						</p>
					</div>
				</section>

				{/* Promotional Panel */}
				<section className="relative hidden flex-col justify-between overflow-hidden bg-primary p-12 text-white lg:flex">
					<div className="absolute -right-32 -top-32 h-96 w-96 rounded-full border-50 border-white/10" />
					<div className="absolute -bottom-40 -left-32 h-125 w-125 rounded-full border-60 border-white/10" />

					<div className="relative z-10">
						<span className="text-sm font-semibold uppercase tracking-[0.25em] text-primary-foreground/80">
							Welcome to PizzaHub
						</span>
					</div>

					<div className="relative z-10 max-w-lg">
						<h2 className="text-5xl font-extrabold leading-tight xl:text-6xl">
							Great food brings people together.
						</h2>
						<p className="mt-6 text-lg leading-8 text-primary-foreground/80">
							Whether you&apos;re here to enjoy your favorite
							meals or build your restaurant business,
							there&apos;s a place for you at PizzaHub.
						</p>

						<div className="mt-9 flex flex-wrap gap-3">
							<span className="rounded-full border border-white/30 px-4 py-2 text-sm">
								Fresh & Delicious
							</span>
							<span className="rounded-full border border-white/30 px-4 py-2 text-sm">
								Easy Ordering
							</span>
							<span className="rounded-full border border-white/30 px-4 py-2 text-sm">
								Vendor Friendly
							</span>
						</div>
					</div>

					<p className="relative z-10 text-sm text-primary-foreground/80">
						© {new Date().getFullYear()} PizzaHub. All rights
						reserved.
					</p>
				</section>
			</div>
		</main>
	);
}
