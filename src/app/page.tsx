"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Bike, ChefHat, Clock, Heart, MapPin, ShieldCheck, Star, Store, Wallet } from "lucide-react";
import { apiFetch } from "@/lib/api";
import { CATEGORIES } from "@/lib/constants";
import type { MenuItem } from "@/lib/types";
import { MenuCard } from "@/components/MenuCard";
import { SafeImage } from "@/components/SafeImage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

const CATEGORY_IMAGES: Record<string, string> = {
  "Classic Pizzas": "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80",
  "Vegetarian Pizzas": "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
  "Meat Lovers": "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80",
  "Specialty / Gourmet Pizzas": "https://images.unsplash.com/photo-1593560708920-61dd8c46a4b4?auto=format&fit=crop&w=800&q=80",
  "Sides & Appetizers": "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=800&q=80",
  "Beverages & Desserts": "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=800&q=80",
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.08, duration: 0.45 } }),
};

export default function HomePage() {
  const [featured, setFeatured] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    apiFetch<MenuItem[]>("/api/menu-items/featured?limit=6", { public: true })
      .then((data) => alive && setFeatured(Array.isArray(data) ? data : []))
      .catch(() => alive && setFeatured([]))
      .finally(() => alive && setLoading(false));
    return () => { alive = false; };
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-stone-950 text-white">
        <SafeImage
          eager
          fill
          sizes="100vw"
          src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1800&q=80"
          alt="Delicious pizza"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 to-stone-950/90" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={0}>
            <Badge className="border-orange-500/40 bg-orange-600/20 text-orange-300">Local shops · Fresh from the oven</Badge>
          </motion.div>
          <motion.h1 variants={fadeUp} initial="hidden" animate="show" custom={1} className="mt-5 max-w-3xl text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Hot &amp; Fresh Pizza Delivered to Your Door
          </motion.h1>
          <motion.p variants={fadeUp} initial="hidden" animate="show" custom={2} className="mt-4 max-w-2xl text-lg text-stone-200">
            Discover neighborhood pizza shops, browse their menus, and order in minutes. Blazing-fast delivery, honest prices, zero fuss.
          </motion.p>
          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3} className="mt-8 flex flex-wrap gap-3">
            <Link href="/menu">
              <Button size="lg">Explore Pizza Menu <ArrowRight className="h-4 w-4" /></Button>
            </Link>
            <Link href="/sign-up">
              <Button size="lg" variant="outline" className="border-white/40 bg-white/10 text-white hover:bg-white/20">Join PizzaHub</Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-8 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-3xl font-extrabold">Featured Menu Items</h2>
            <p className="mt-1 text-stone-500">Approved favorites from our top-rated local shops.</p>
          </div>
          <Link href="/menu" className="text-sm font-semibold text-orange-600 hover:underline">View all items →</Link>
        </motion.div>

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-80 w-full" />)}
          </div>
        ) : featured.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((item, i) => (
              <motion.div key={item.id} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}>
                <MenuCard item={item} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-stone-300 p-10 text-center dark:border-stone-700">
            <p className="font-semibold">No featured items yet</p>
            <p className="mt-1 text-sm text-stone-500">New pizzas are being added by local shops. Check the full menu soon.</p>
            <Link href="/menu" className="mt-4 inline-block text-sm font-semibold text-orange-600 hover:underline">Browse the menu →</Link>
          </div>
        )}
      </section>

      {/* Categories */}
      <section className="bg-white py-16 dark:bg-stone-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold">Explore by Category</h2>
          <p className="mt-1 text-stone-500">Whatever you&apos;re craving, there&apos;s a slice with your name on it.</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((cat, i) => (
              <motion.div key={cat} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i}>
                <Link href={`/menu?category=${encodeURIComponent(cat)}`} className="group relative block h-44 overflow-hidden rounded-xl">
                  <SafeImage fill src={CATEGORY_IMAGES[cat]} alt={cat} className="object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
                  <span className="absolute bottom-4 left-4 text-lg font-bold text-white">{cat}</span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-extrabold">Why Choose PizzaHub?</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: <Clock className="h-6 w-6" />, title: "Fast Delivery", text: "Order in minutes and track your pizza from oven to doorstep." },
            { icon: <ChefHat className="h-6 w-6" />, title: "Real Local Shops", text: "Every menu item is published and reviewed from verified restaurants." },
            { icon: <ShieldCheck className="h-6 w-6" />, title: "Secure Ordering", text: "Role-based accounts, protected dashboards and verified payments." },
            { icon: <Wallet className="h-6 w-6" />, title: "Vendor Friendly", text: "Free to start. Go Premium for unlimited items and featured placement." },
          ].map((f, i) => (
            <motion.div key={f.title} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i} className="rounded-xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900">
              <div className="rounded-lg bg-orange-100 p-3 text-orange-700 w-fit dark:bg-orange-950 dark:text-orange-400">{f.icon}</div>
              <h3 className="mt-4 font-bold">{f.title}</h3>
              <p className="mt-1 text-sm text-stone-500">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-stone-100 py-16 dark:bg-stone-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-extrabold">How PizzaHub Works</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { icon: <Store className="h-6 w-6" />, step: "1. Browse & Pick", text: "Search menus by name, category or location and view item details." },
              { icon: <Heart className="h-6 w-6" />, step: "2. Order & Pay", text: "Send your order with delivery date and address. The shop accepts it live." },
              { icon: <Bike className="h-6 w-6" />, step: "3. Delivered Hot", text: "Track the status and enjoy — hot, fresh, and right on time." },
            ].map((s, i) => (
              <motion.div key={s.step} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i} className="rounded-xl bg-white p-6 text-center shadow-sm dark:bg-stone-950">
                <div className="mx-auto w-fit rounded-full bg-orange-600 p-3 text-white">{s.icon}</div>
                <h3 className="mt-4 font-bold">{s.step}</h3>
                <p className="mt-1 text-sm text-stone-500">{s.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-center text-3xl font-extrabold">What Customers Say</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { name: "Amelia R.", text: "The Meat Lovers pizza arrived piping hot in 25 minutes. Ordering is stupidly easy.", area: "Downtown" },
            { name: "Daniel K.", text: "I love that every shop is reviewed. No sketchy listings, just great pizza near me.", area: "Riverside" },
            { name: "Sara M.", text: "As a small shop owner, PizzaHub's dashboard and Premium plan grew our orders fast.", area: "Vendor Partner" },
          ].map((t, i) => (
            <motion.figure key={t.name} variants={fadeUp} initial="hidden" whileInView="show" viewport={{ once: true }} custom={i} className="rounded-xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900">
              <div className="flex gap-1 text-amber-500">{Array.from({ length: 5 }).map((_, j) => <Star key={j} className="h-4 w-4 fill-amber-500" />)}</div>
              <blockquote className="mt-3 text-stone-600 dark:text-stone-300">“{t.text}”</blockquote>
              <figcaption className="mt-4">
                <p className="font-semibold">{t.name}</p>
                <p className="flex items-center gap-1 text-xs text-stone-400"><MapPin className="h-3 w-3" /> {t.area}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </section>
    </div>
  );
}
