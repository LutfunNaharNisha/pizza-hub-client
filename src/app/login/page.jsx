"use client";

import {
	ArrowRight,
	Eye,
	EyeOff,
	Lock,
	Mail,
	Pizza,
	ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-hot-toast";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { FcGoogle } from "react-icons/fc";

export default function LoginPage() {
	const router = useRouter();

	const [showPassword, setShowPassword] = useState(false);
	const [loading, setLoading] = useState(false);

	const [formData, setFormData] = useState({
		email: "",
		password: "",
	});

	const handleChange = (e) => {
		setFormData((prev) => ({
			...prev,
			[e.target.name]: e.target.value,
		}));
	};

	const redirectByRole = async () => {
		const session = await authClient.getSession();
		const role = session?.data?.user?.role;

		if (role === "admin") {
			router.replace("/admin/dashboard");
		} else if (role === "vendor") {
			router.replace("/vendor/dashboard");
		} else {
			router.replace("/");
		}

		router.refresh();
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		setLoading(true);

		try {
			const { error } = await authClient.signIn.email({
				email: formData.email.trim(),
				password: formData.password,
			});

			if (error) {
				toast.error(error.message || "Invalid email or password.");
				return;
			}

			toast.success("Welcome back to PizzaHub!");
			await redirectByRole();
		} catch (error) {
			toast.error(error.message || "Unable to sign in.");
		} finally {
			setLoading(false);
		}
	};

	const handleGoogleLogin = async () => {
		setLoading(true);

		try {
			const { error } = await authClient.signIn.social({
				provider: "google",
				callbackURL: "/auth/redirect",
			});

			if (error) {
				toast.error(error.message || "Google login failed.");
				setLoading(false);
			}
		} catch (error) {
			toast.error(error.message || "Google authentication failed.");
			setLoading(false);
		}
	};

	return (
		<main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-muted/40 px-4 py-10">
			<div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
			<div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />

			<div className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl border border-border bg-card shadow-2xl md:grid-cols-[1fr_1.1fr]">
				{/* Visual Panel */}
				<section className="relative hidden min-h-162.5 flex-col justify-between overflow-hidden bg-primary p-10 text-white md:flex">
					<div className="absolute -right-20 top-28 h-72 w-72 rounded-full border-35 border-white/10" />
					<div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full border-40 border-white/10" />

					<Link
						href="/"
						className="relative z-10 flex items-center gap-3"
					>
						<span className="rounded-xl bg-white p-2 text-primary">
							<Pizza size={28} />
						</span>
						<span className="text-2xl font-extrabold">
							PizzaHub
						</span>
					</Link>

					<div className="relative z-10">
						<p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary-foreground/80">
							Your food journey continues
						</p>
						<h1 className="text-5xl font-extrabold leading-tight">
							Your favorites are just a few clicks away.
						</h1>
						<p className="mt-6 max-w-sm text-lg leading-8 text-primary-foreground/80">
							Sign in to discover delicious food, manage your
							orders, and enjoy everything PizzaHub has to offer.
						</p>
					</div>

					<div className="relative z-10 flex items-center gap-2 text-sm text-primary-foreground/80">
						<ShieldCheck size={18} />
						Secure authentication
					</div>
				</section>

				{/* Login Form */}
				<section className="flex items-center justify-center px-6 py-12 sm:px-12">
					<div className="w-full max-w-md">
						<Link
							href="/"
							className="mb-10 inline-flex items-center gap-2 md:hidden"
						>
							<Pizza className="h-8 w-8 text-primary" />
							<span className="text-2xl font-extrabold">
								Pizza<span className="text-primary">Hub</span>
							</span>
						</Link>

						<div className="mb-9">
							<p className="mb-2 text-sm font-bold uppercase tracking-widest text-primary">
								Welcome back
							</p>
							<h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
								Sign in to your account
							</h2>
							<p className="mt-3 text-sm leading-6 text-muted-foreground">
								Enter your details below to access your PizzaHub
								account.
							</p>
						</div>

						<form
							onSubmit={handleSubmit}
							className="space-y-5"
						>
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
										placeholder="Enter your password"
										value={formData.password}
										onChange={handleChange}
										className="h-12 pl-10 pr-12"
										autoComplete="current-password"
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
							</div>

							<div className="flex justify-end">
								<Link
									href="/forgot-password"
									className="text-sm font-medium text-primary hover:underline"
								>
									Forgot password?
								</Link>
							</div>

							<Button
								type="submit"
								disabled={loading}
								className="h-12 w-full bg-primary text-base font-semibold hover:opacity-90"
							>
								{loading ? "Signing In..." : "Sign In"}
								{!loading && (
									<ArrowRight className="ml-2 h-4 w-4" />
								)}
							</Button>
						</form>

						<div className="relative my-7">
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
							onClick={handleGoogleLogin}
							className="h-12 w-full gap-3 border-border font-medium hover:bg-accent"
						>
							<FcGoogle className="h-5 w-5" />
							Continue with Google
						</Button>

						<p className="mt-8 text-center text-sm text-muted-foreground">
							Don&apos;t have an account?{" "}
							<Link
								href="/register"
								className="font-semibold text-primary hover:underline"
							>
								Create an account
							</Link>
						</p>

						<div className="mt-7 text-center">
							<Link
								href="/"
								className="text-sm text-muted-foreground hover:text-primary"
							>
								← Back to Home
							</Link>
						</div>
					</div>
				</section>
			</div>
		</main>
	);
}
