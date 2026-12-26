"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  CreditCard, Crown, Heart, Home, LayoutDashboard, ListOrdered, Menu as MenuIcon, ShieldCheck,
  ShoppingBag, Store, Users, X,
} from "lucide-react";
import { toast } from "sonner";
import { clearApiToken } from "@/lib/api";
import { getSessionUser, signOut, useSession } from "@/lib/auth-client";
import { useAuthProfile } from "@/lib/hooks";
import { cn } from "@/lib/utils";
import { SafeImage } from "@/components/SafeImage";
import { Badge } from "@/components/ui/badge";
import { PageLoader } from "@/components/ui/skeleton";

type NavItem = { label: string; href: string; icon: React.ReactNode };

function navForRole(role: string): NavItem[] {
  if (role === "admin") {
    return [
      { label: "Overview", href: "/dashboard/admin", icon: <LayoutDashboard className="h-4 w-4" /> },
      { label: "Manage Users", href: "/dashboard/admin/users", icon: <Users className="h-4 w-4" /> },
      { label: "Manage Menu Items", href: "/dashboard/admin/menu-items", icon: <MenuIcon className="h-4 w-4" /> },
      { label: "Transactions", href: "/dashboard/admin/transactions", icon: <CreditCard className="h-4 w-4" /> },
    ];
  }
  if (role === "vendor") {
    return [
      { label: "Overview", href: "/dashboard/vendor", icon: <LayoutDashboard className="h-4 w-4" /> },
      { label: "My Menu Items", href: "/dashboard/vendor/menu", icon: <MenuIcon className="h-4 w-4" /> },
      { label: "Add Menu Item", href: "/dashboard/vendor/add-item", icon: <Store className="h-4 w-4" /> },
      { label: "Customer Orders", href: "/dashboard/vendor/orders", icon: <ShoppingBag className="h-4 w-4" /> },
      { label: "Subscription", href: "/dashboard/vendor/subscription", icon: <Crown className="h-4 w-4" /> },
    ];
  }
  return [
    { label: "Overview", href: "/dashboard/customer", icon: <LayoutDashboard className="h-4 w-4" /> },
    { label: "My Orders", href: "/dashboard/customer/orders", icon: <ListOrdered className="h-4 w-4" /> },
    { label: "Favorites", href: "/favorites", icon: <Heart className="h-4 w-4" /> },
  ];
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, isPending } = useSession();
  const user = getSessionUser(session?.user);
  const { profile, profileLoading, role } = useAuthProfile();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Critical: never redirect while the session is still resolving.
  // Reloading a private route therefore shows a loader, not Login.
  useEffect(() => {
    if (isPending) return;
    if (!session) {
      router.replace(`/sign-in?callbackUrl=${encodeURIComponent(pathname)}`);
      return;
    }
    const r = role || user?.role;
    if (!r) return; // wait for role
    const segment = pathname.split("/")[2]; // customer | vendor | admin
    if (segment && ["customer", "vendor", "admin"].includes(segment) && segment !== r) {
      router.replace(`/dashboard/${r}`);
    }
  }, [isPending, session, role, user?.role, pathname, router]);

  if (isPending || (session && profileLoading && !role)) {
    return <PageLoader label="Loading your dashboard…" />;
  }
  if (!session) return <PageLoader label="Redirecting to sign in…" />;

  const effectiveRole = role || user?.role || "customer";
  const nav = navForRole(effectiveRole);

  const handleLogout = async () => {
    clearApiToken();
    await signOut();
    toast.success("Signed out successfully");
    router.push("/");
    router.refresh();
  };

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-3 border-b border-stone-200 p-4 dark:border-stone-800">
        {user?.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <SafeImage src={user.image || ""} alt={user.name || ""} width={40} height={40} className="h-10 w-10 rounded-full object-cover ring-2 ring-orange-100 dark:ring-stone-700" />
        ) : (
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-600 font-bold text-white">
            {(user?.name || "?").charAt(0).toUpperCase()}
          </span>
        )}
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{profile?.name || user?.name}</p>
          <p className="text-xs capitalize text-stone-500">{effectiveRole}</p>
        </div>
        {profile?.subscriptionPlan === "premium" && <Crown className="ml-auto h-5 w-5 text-amber-500" />}
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMobileOpen(false)}
            className={cn(
              "flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-orange-50 hover:text-orange-700 dark:hover:bg-stone-800",
              pathname === item.href ? "bg-orange-600 text-white hover:bg-orange-600 hover:text-white" : "text-stone-700 dark:text-stone-200"
            )}
          >
            {item.icon} {item.label}
          </Link>
        ))}
        <Link href="/profile" onClick={() => setMobileOpen(false)} className={cn("flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium hover:bg-orange-50 hover:text-orange-700 dark:hover:bg-stone-800", pathname === "/profile" ? "text-orange-600" : "text-stone-700 dark:text-stone-200")}>
          <ShieldCheck className="h-4 w-4" /> Profile Settings
        </Link>
        <Link href="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium text-stone-700 hover:bg-orange-50 hover:text-orange-700 dark:text-stone-200 dark:hover:bg-stone-800">
          <Home className="h-4 w-4" /> Back to Home
        </Link>
      </nav>
      <div className="border-t border-stone-200 p-3 dark:border-stone-800">
        {effectiveRole === "vendor" && (
          <div className="mb-3 flex items-center justify-between rounded-md bg-stone-100 px-3 py-2 dark:bg-stone-800">
            <span className="text-sm">Plan</span>
            <Badge className={profile?.subscriptionPlan === "premium" ? "bg-amber-500 text-white border-amber-500" : ""}>
              {profile?.subscriptionPlan === "premium" ? "Premium" : "Free"}
            </Badge>
          </div>
        )}
        <button onClick={handleLogout} className="w-full rounded-md px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40">
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="mx-auto flex w-full max-w-[1600px] flex-1">
      <aside className="sticky top-16 hidden h-[calc(100vh-4rem)] w-64 shrink-0 border-r border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-950 lg:block">
        {sidebar}
      </aside>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2 border-b border-stone-200 bg-white px-4 py-3 dark:border-stone-800 dark:bg-stone-950 lg:hidden">
          <button onClick={() => setMobileOpen(true)} className="rounded-md p-2 hover:bg-stone-100 dark:hover:bg-stone-800" aria-label="Open dashboard menu">
            <MenuIcon className="h-5 w-5" />
          </button>
          <span className="font-semibold capitalize">{effectiveRole} Dashboard</span>
        </div>
        <div className="p-4 sm:p-6">{children}</div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 bg-white shadow-xl dark:bg-stone-950">
            <button className="absolute right-3 top-3 rounded-md p-1.5 hover:bg-stone-100 dark:hover:bg-stone-800" onClick={() => setMobileOpen(false)} aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
            {sidebar}
          </aside>
        </div>
      )}
    </div>
  );
}
