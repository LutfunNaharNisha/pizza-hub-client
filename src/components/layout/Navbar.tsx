"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { ChevronDown, ChevronRight, Crown, Heart, LayoutDashboard, LogOut, Menu as MenuIcon, Moon, Pizza, Settings, Sun, X } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import { toast } from "sonner";
import { clearApiToken } from "@/lib/api";
import { signOut, useSession, getSessionUser } from "@/lib/auth-client";
import { dashboardPathFor } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { data: session, isPending } = useSession();
  const user = getSessionUser(session?.user);
  const pathname = usePathname();
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);

  const role = user?.role || null;
  const dashboardPath = dashboardPathFor(role);

  const handleLogout = async () => {
    setDropOpen(false);
    setMobileOpen(false);
    clearApiToken();
    await signOut();
    toast.success("Signed out successfully");
    router.push("/");
    router.refresh();
  };

  const linkCls = (href: string) =>
    cn(
      "rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-orange-50 hover:text-orange-700 dark:hover:bg-stone-800",
      pathname === href ? "text-orange-600" : "text-stone-700 dark:text-stone-200"
    );

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/90 backdrop-blur dark:border-stone-800 dark:bg-stone-950/90">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-orange-600">
          <Pizza className="h-7 w-7" />
          <span>
            Pizza<span className="text-stone-900 dark:text-white">Hub</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          <Link href="/" className={linkCls("/")}>Home</Link>
          <Link href="/menu" className={linkCls("/menu")}>Browse Menu</Link>
          {role === "customer" && (
            <Link href="/favorites" className={linkCls("/favorites")}>
              <span className="inline-flex items-center gap-1"><Heart className="h-4 w-4" /> Favorites</span>
            </Link>
          )}
          {user && <Link href={dashboardPath} className={linkCls(dashboardPath)}>Dashboard</Link>}
        </div>

        <div className="flex items-center gap-2">
          <button
            aria-label="Toggle theme"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-md p-2 hover:bg-stone-100 dark:hover:bg-stone-800"
          >
            <Sun className="hidden h-5 w-5 dark:block" />
            <Moon className="h-5 w-5 dark:hidden" />
          </button>

          {isPending ? (
            <div className="h-9 w-24 animate-pulse rounded-md bg-stone-200 dark:bg-stone-800" />
          ) : user ? (
            <div className="relative">
              <button
                onClick={() => setDropOpen((v) => !v)}
                aria-expanded={dropOpen}
                className={cn(
                  "flex items-center gap-2 rounded-full border py-1 pl-1 pr-2.5 transition-all hover:shadow-sm",
                  dropOpen
                    ? "border-orange-300 bg-orange-50 dark:border-orange-800 dark:bg-stone-800"
                    : "border-stone-200 hover:border-stone-300 dark:border-stone-700 dark:hover:border-stone-600"
                )}
              >
                {user.image ? (
                  <SafeImage src={user.image} alt={user.name} width={32} height={32} className="h-8 w-8 rounded-full object-cover ring-2 ring-orange-200 dark:ring-stone-600" />
                ) : (
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-amber-500 text-sm font-bold text-white">
                    {(user.name || "?").charAt(0).toUpperCase()}
                  </span>
                )}
                <span className="hidden max-w-[140px] truncate text-sm font-semibold sm:block">{user.name}</span>
                {user.subscriptionPlan === "premium" && <Crown className="h-4 w-4 text-amber-500" />}
                <ChevronDown className={cn("h-4 w-4 text-stone-500 transition-transform duration-200", dropOpen && "rotate-180")} />
              </button>
              {dropOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setDropOpen(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="absolute right-0 z-20 mt-3 w-72 origin-top-right overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xl ring-1 ring-black/5 dark:border-stone-700 dark:bg-stone-900 dark:ring-white/10"
                  >
                    {/* Profile header */}
                    <div className="flex items-center gap-3 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-500 px-4 py-4 text-white">
                      {user.image ? (
                        <SafeImage src={user.image} alt="" width={44} height={44} className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-white/70" />
                      ) : (
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/20 text-base font-bold ring-2 ring-white/40">
                          {(user.name || "?").charAt(0).toUpperCase()}
                        </span>
                      )}
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold">{user.name}</p>
                        <p className="truncate text-xs text-white/80">{user.email}</p>
                      </div>
                      <span className="flex shrink-0 items-center gap-1 rounded-full bg-white/20 px-2.5 py-1 text-[11px] font-bold capitalize backdrop-blur">
                        {user.subscriptionPlan === "premium" && <Crown className="h-3 w-3" />}
                        {role}
                      </span>
                    </div>

                    {/* Menu links */}
                    <nav className="p-2">
                      {[
                        { label: "Dashboard", href: dashboardPath, icon: <LayoutDashboard className="h-4 w-4" />, chip: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400" },
                        { label: "Profile Settings", href: "/profile", icon: <Settings className="h-4 w-4" />, chip: "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-400" },
                        ...(role === "customer" ? [{ label: "My Favorites", href: "/favorites", icon: <Heart className="h-4 w-4" />, chip: "bg-rose-100 text-rose-600 dark:bg-rose-950 dark:text-rose-400" }] : []),
                        ...(role === "vendor" ? [{ label: "Subscription", href: "/dashboard/vendor/subscription", icon: <Crown className="h-4 w-4" />, chip: "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400" }] : []),
                      ].map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setDropOpen(false)}
                          className="group flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-sm font-medium text-stone-700 transition-all hover:bg-orange-50 hover:text-orange-700 dark:text-stone-200 dark:hover:bg-stone-800"
                        >
                          <span className={cn("flex h-8 w-8 items-center justify-center rounded-lg transition-transform group-hover:scale-105", item.chip)}>{item.icon}</span>
                          {item.label}
                          <ChevronRight className="ml-auto h-4 w-4 text-stone-300 transition-all group-hover:translate-x-0.5 group-hover:text-orange-500 dark:text-stone-600" />
                        </Link>
                      ))}
                    </nav>

                    <div className="border-t border-stone-100 p-2 dark:border-stone-800">
                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-xl px-2.5 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 dark:hover:bg-red-950/40"
                      >
                        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400">
                          <LogOut className="h-4 w-4" />
                        </span>
                        Logout
                      </button>
                    </div>
                  </motion.div>
                </>
              )}
            </div>
          ) : (
            <div className="hidden items-center gap-2 md:flex">
              <Link href="/sign-in" className="rounded-md px-3 py-2 text-sm font-medium hover:bg-stone-100 dark:hover:bg-stone-800">Sign In</Link>
              <Link href="/sign-up" className="rounded-md bg-orange-600 px-4 py-2 text-sm font-medium text-white hover:bg-orange-700">Sign Up</Link>
            </div>
          )}

          <button className="rounded-md p-2 hover:bg-stone-100 dark:hover:bg-stone-800 md:hidden" onClick={() => setMobileOpen((v) => !v)} aria-label="Toggle menu">
            {mobileOpen ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-stone-200 px-4 py-3 dark:border-stone-800 md:hidden">
          <div className="flex flex-col gap-1">
            <Link href="/" onClick={() => setMobileOpen(false)} className={linkCls("/")}>Home</Link>
            <Link href="/menu" onClick={() => setMobileOpen(false)} className={linkCls("/menu")}>Browse Menu</Link>
            {user ? (
              <>
                <Link href={dashboardPath} onClick={() => setMobileOpen(false)} className={linkCls(dashboardPath)}>Dashboard</Link>
                {role === "customer" && <Link href="/favorites" onClick={() => setMobileOpen(false)} className={linkCls("/favorites")}>Favorites</Link>}
                <Link href="/profile" onClick={() => setMobileOpen(false)} className={linkCls("/profile")}>Profile Settings</Link>
                <button onClick={handleLogout} className="rounded-md px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50">Logout</button>
              </>
            ) : (
              <>
                <Link href="/sign-in" onClick={() => setMobileOpen(false)} className={linkCls("/sign-in")}>Sign In</Link>
                <Link href="/sign-up" onClick={() => setMobileOpen(false)} className="rounded-md bg-orange-600 px-3 py-2 text-sm font-medium text-white">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
