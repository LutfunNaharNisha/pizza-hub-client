import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone, Pizza, Twitter, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <Link href="/" className="flex items-center gap-2 text-xl font-extrabold text-orange-600">
            <Pizza className="h-7 w-7" />
            <span>Pizza<span className="text-stone-900 dark:text-white">Hub</span></span>
          </Link>
          <p className="mt-3 text-sm text-stone-500 dark:text-stone-400">
            Hot &amp; fresh pizza from local shops, delivered to your door. Discover menus, order in minutes, track every slice.
          </p>
          <div className="mt-4 flex gap-3">
            {[Facebook, Instagram, Twitter, Youtube].map((Icon, i) => (
              <a key={i} href="#" aria-label="Social link" className="rounded-full bg-stone-100 p-2 text-stone-600 hover:bg-orange-100 hover:text-orange-600 dark:bg-stone-800 dark:text-stone-300">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-semibold">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm text-stone-500 dark:text-stone-400">
            <li><Link href="/" className="hover:text-orange-600">Home</Link></li>
            <li><Link href="/menu" className="hover:text-orange-600">Browse Menu</Link></li>
            <li><Link href="/sign-in" className="hover:text-orange-600">Sign In</Link></li>
            <li><Link href="/sign-up" className="hover:text-orange-600">Sign Up</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold">For Businesses</h4>
          <ul className="mt-3 space-y-2 text-sm text-stone-500 dark:text-stone-400">
            <li><Link href="/sign-up" className="hover:text-orange-600">Become a Vendor</Link></li>
            <li><Link href="/dashboard/vendor/subscription" className="hover:text-orange-600">Premium Plan</Link></li>
            <li><Link href="/dashboard" className="hover:text-orange-600">Vendor Dashboard</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold">Contact</h4>
          <ul className="mt-3 space-y-2 text-sm text-stone-500 dark:text-stone-400">
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4 text-orange-600" /> PizzaHub HQ, Food Street</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-orange-600" /> +1 (555) 010-2030</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-orange-600" /> hello@pizzahub.example</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-stone-200 py-4 text-center text-sm text-stone-500 dark:border-stone-800 dark:text-stone-400">
        © {new Date().getFullYear()} PizzaHub. All rights reserved.
      </div>
    </footer>
  );
}
