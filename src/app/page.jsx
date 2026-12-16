import FeaturedMenu from "@/components/home/FeaturedMenu";
import PizzaCategories from "@/components/home/PizzaCategories";
import Hero from "@/components/shared/Hero";
import { featuredMenuItems, pizzaCategories } from "../../DummyData/data";

export default async function Home() {
	// const response = await fetch(
	// 	`${process.env.NEXT_PUBLIC_API_URL}/menu/featured`,
	// 	{ cache: "no-store" },
	// );

	// const items = response.ok ? await response.json() : [];

	return (
		<main>
			<Hero />
			<FeaturedMenu items={featuredMenuItems} />
			<PizzaCategories categories={pizzaCategories} />
		</main>
	);
}
