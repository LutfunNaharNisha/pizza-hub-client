"use client";

import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

import {
	ChevronDown,
	LayoutDashboard,
	LogOut,
	Menu,
	Settings,
	UserRound,
	X,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

import ThemeToggle from "@/components/shared/ThemeToggle";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navbar = () => {
	const router = useRouter();
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	const { data: session, isPending } = authClient.useSession();

	const user = session?.user;
	const role = user?.role || "customer";

	const dashboardLinks = {
		admin: {
			label: "Admin Dashboard",
			href: "/admin/dashboard",
		},
		vendor: {
			label: "Vendor Dashboard",
			href: "/vendor/dashboard",
		},
		customer: {
			label: "My Dashboard",
			href: "/customer/dashboard",
		},
	};

	const dashboard = dashboardLinks[role] || dashboardLinks.customer;

	const navigationLinks = [
		{ label: "Home", href: "/" },
		{ label: "Browse Menu", href: "/menu" },
		...(user
			? [
					{ label: "My Orders", href: "/my-orders" },
					...(role === "vendor"
						? [{ label: "My Menu", href: "/vendor/menu" }]
						: []),
					...(role === "admin"
						? [{ label: "Manage Orders", href: "/admin/orders" }]
						: []),
				]
			: []),
	];

	const handleLogout = async () => {
		try {
			await authClient.signOut();
			setMobileMenuOpen(false);
			router.push("/");
			router.refresh();
		} catch (error) {
			console.error("Logout failed:", error);
		}
	};

	return (
		<header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur-md">
			<nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
				{/* Logo */}
				<Link
					href="/"
					className="flex shrink-0 items-center gap-2"
				>
					<Image
						src="/Logo.png"
						alt="PizzaHub Logo"
						width={48}
						height={48}
						priority
						className="h-11 w-11 object-contain"
					/>
					<span className="text-2xl font-extrabold tracking-tight">
						Pizza<span className="text-red-600">Hub</span>
					</span>
				</Link>

				{/* Desktop Navigation */}
				<div className="hidden items-center gap-8 md:flex">
					{navigationLinks.map((link) => (
						<Link
							key={link.href}
							href={link.href}
							className="text-sm font-medium text-muted-foreground transition-colors hover:text-red-600"
						>
							{link.label}
						</Link>
					))}
				</div>

				{/* Desktop Authentication */}
				<div className="hidden items-center gap-3 md:flex">
					<ThemeToggle />
					{isPending ? (
						<div className="h-9 w-24 animate-pulse rounded-md bg-muted" />
					) : user ? (
						<DropdownMenu>
							<DropdownMenuTrigger asChild>
								<Button
									variant="ghost"
									className="flex items-center gap-2"
								>
									<Avatar className="h-9 w-9">
										<AvatarImage
											src={user.image || ""}
											alt={user.name}
										/>
										<AvatarFallback>
											{user.name
												?.charAt(0)
												?.toUpperCase() || "U"}
										</AvatarFallback>
									</Avatar>

									<span className="max-w-28 truncate font-medium">
										{user.name}
									</span>

									<ChevronDown className="h-4 w-4" />
								</Button>
							</DropdownMenuTrigger>

							<DropdownMenuContent
								align="end"
								className="w-56"
							>
								<DropdownMenuLabel>
									<p>{user.name}</p>
									<p className="text-xs font-normal text-muted-foreground">
										{user.email}
									</p>
								</DropdownMenuLabel>

								<DropdownMenuSeparator />

								<DropdownMenuItem asChild>
									<Link href={dashboard.href}>
										<LayoutDashboard className="mr-2 h-4 w-4" />
										{dashboard.label}
									</Link>
								</DropdownMenuItem>

								<DropdownMenuItem asChild>
									<Link href="/profile">
										<Settings className="mr-2 h-4 w-4" />
										Profile Settings
									</Link>
								</DropdownMenuItem>

								<DropdownMenuSeparator />

								<DropdownMenuItem
									onClick={handleLogout}
									className="cursor-pointer text-red-600 focus:text-red-600"
								>
									<LogOut className="mr-2 h-4 w-4" />
									Logout
								</DropdownMenuItem>
							</DropdownMenuContent>
						</DropdownMenu>
					) : (
						<>
							<Button
								variant="ghost"
								asChild
							>
								<Link href="/login">Sign In</Link>
							</Button>

							<Button
								asChild
								className="bg-red-600 hover:bg-red-700"
							>
								<Link href="/register">Sign Up</Link>
							</Button>
						</>
					)}
				</div>

				{/* Mobile Menu Button */}
				<Button
					variant="ghost"
					size="icon"
					className="md:hidden"
					onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
					aria-label="Toggle navigation menu"
				>
					{mobileMenuOpen ? (
						<X className="h-6 w-6" />
					) : (
						<Menu className="h-6 w-6" />
					)}
				</Button>
			</nav>

			{/* Mobile Navigation */}
			{mobileMenuOpen && (
				<div className="border-t bg-background px-4 py-5 md:hidden">
					<div className="mx-auto flex max-w-7xl flex-col gap-4">
						{navigationLinks.map((link) => (
							<Link
								key={link.href}
								href={link.href}
								onClick={() => setMobileMenuOpen(false)}
								className="text-sm font-medium text-muted-foreground hover:text-red-600"
							>
								{link.label}
							</Link>
						))}

						<div className="border-t pt-4">
							<ThemeToggle />
							{isPending ? (
								<div className="h-9 w-full animate-pulse rounded-md bg-muted" />
							) : user ? (
								<div className="flex flex-col gap-3">
									<div className="flex items-center gap-3">
										<Avatar>
											<AvatarImage
												src={user.image || ""}
											/>
											<AvatarFallback>
												{user.name
													?.charAt(0)
													?.toUpperCase() || "U"}
											</AvatarFallback>
										</Avatar>

										<div className="min-w-0">
											<p className="truncate font-semibold">
												{user.name}
											</p>
											<p className="truncate text-xs text-muted-foreground">
												{user.email}
											</p>
										</div>
									</div>

									<Link
										href={dashboard.href}
										onClick={() => setMobileMenuOpen(false)}
										className="flex items-center gap-2 text-sm"
									>
										<LayoutDashboard className="h-4 w-4" />
										{dashboard.label}
									</Link>

									<Link
										href="/profile"
										onClick={() => setMobileMenuOpen(false)}
										className="flex items-center gap-2 text-sm"
									>
										<UserRound className="h-4 w-4" />
										Profile Settings
									</Link>

									<Button
										variant="destructive"
										onClick={handleLogout}
										className="w-full"
									>
										<LogOut className="mr-2 h-4 w-4" />
										Logout
									</Button>
								</div>
							) : (
								<div className="flex flex-col gap-3">
									<Button
										variant="outline"
										asChild
									>
										<Link
											href="/login"
											onClick={() =>
												setMobileMenuOpen(false)
											}
										>
											Sign In
										</Link>
									</Button>

									<Button
										asChild
										className="bg-red-600 hover:bg-red-700"
									>
										<Link
											href="/register"
											onClick={() =>
												setMobileMenuOpen(false)
											}
										>
											Sign Up
										</Link>
									</Button>
								</div>
							)}
						</div>
					</div>
				</div>
			)}
		</header>
	);
};

export default Navbar;
