
import Link from "next/link";
import { ArrowRight, CookingPot, Tags } from "lucide-react";
import { getTags } from "@/lib/api";

const mealTypes = [
  "Breakfast",
  "Lunch",
  "Dinner",
  "Snack",
  "Dessert",
  "Appetizer",
  "Beverage",
  "Side Dish",
  "Main Course",
  "Salad",
  "Soup",
  "Bread",
  "Sauce",
];
export default async function BrowseLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const tags = await getTags();

  return (
    <div className="min-h-screen bg-[#FFF8ED]">
      <div className="mx-auto max-w-[1500px] px-5 py-8 sm:px-8 lg:px-12 lg:py-10">

        {/* Browse introduction */}
        <section className="mb-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#E85D3F]">
                <CookingPot size={17} />
                <span>YOUR KITCHEN, YOUR INSPIRATION</span>
              </div>

              <h2 className="font-serif text-2xl font-bold text-[#392923] sm:text-3xl">
                Explore something delicious
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-[#82736C]">
                Discover recipes, explore different cuisines and find
                something wonderful to prepare today.
              </p>
            </div>

            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#78A66A] transition hover:text-[#527E48]"
            >
              Back home
              <ArrowRight size={16} />
            </Link>
          </div>
        </section>

        {/* Meal categories */}
        <section className="mb-8 rounded-2xl border border-[#EADFD2] bg-white p-5 sm:p-6">
          <div className="mb-4">
            <h3 className="font-serif text-lg font-bold text-[#392923]">
              Browse by meal
            </h3>
            <p className="mt-1 text-sm text-[#82736C]">
              What are you in the mood for?
            </p>
          </div>

          <nav className="flex flex-wrap gap-3">
            {mealTypes.map((meal) => (
              <Link
                key={meal}
                href={`/meals/${meal.toLowerCase()}`}
                className="rounded-full border border-[#EADFD2] bg-[#FFF8ED] px-5 py-2.5 text-sm font-medium text-[#76665B] transition hover:border-[#E85D3F] hover:bg-[#E85D3F] hover:text-white"
              >
                {meal}
              </Link>
            ))}
          </nav>
        </section>

        {/* Popular tags */}
        <section className="mb-10">
          <div className="mb-4 flex items-center gap-2">
            <Tags size={18} className="text-[#78A66A]" />
            <h3 className="font-serif text-lg font-bold text-[#392923]">
              Popular inspiration
            </h3>
          </div>

          <div className="flex flex-wrap gap-2">
            {tags.slice(0, 50).map((tag) => (
              <Link
                key={tag}
                href={`/tags/${encodeURIComponent(tag)}`}
                className="rounded-full bg-[#EAF2E6] px-4 py-2 text-xs font-medium capitalize text-[#527E48] transition hover:bg-[#78A66A] hover:text-white"
              >
                {tag}
              </Link>
            ))}
          </div>
        </section>

        {/* Page content */}
        <main className="min-w-0">
          {children}
        </main>

      </div>
    </div>
  );
}
