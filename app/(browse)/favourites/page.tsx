
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock3, Heart, Star, Trash2 } from "lucide-react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type { RecipeSummary } from "@/lib/types";

export default function FavouritesPage() {
  const [favourites, setFavourites] = useLocalStorage<number[]>(
    "igikoni-favourites",
    []
  );

  const [recipes, setRecipes] = useState<RecipeSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadFavourites() {
      if (favourites.length === 0) {
        setRecipes([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(false);

      try {
        const results = await Promise.all(
          favourites.map(async (id) => {
            const response = await fetch(
              `https://dummyjson.com/recipes/${id}`
            );

            if (!response.ok) {
              throw new Error("Could not load a favourite recipe.");
            }

            return response.json() as Promise<RecipeSummary>;
          })
        );

        if (!cancelled) {
          setRecipes(results);
        }
      } catch {
        if (!cancelled) {
          setError(true);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadFavourites();

    return () => {
      cancelled = true;
    };
  }, [favourites]);

  function removeFavourite(id: number) {
    setFavourites((current) => current.filter((item) => item !== id));
  }

  return (
    <main className="min-h-screen bg-[#FFF8ED]">
      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-12">
        <div className="mb-10">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#E85D3F]">
            <Heart size={17} fill="currentColor" />
            YOUR COLLECTION
          </div>

          <h1 className="font-serif text-4xl font-bold text-[#392923] sm:text-5xl">
            Your favourite recipes
          </h1>

          <p className="mt-3 max-w-xl text-[#82736C]">
            Keep the dishes you love close. Your favourite recipes are
            collected here whenever you need inspiration.
          </p>

          <p className="mt-4 text-sm font-medium text-[#82736C]">
            {favourites.length}{" "}
            {favourites.length === 1 ? "recipe" : "recipes"} saved
          </p>
        </div>

        {loading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="h-80 animate-pulse rounded-3xl bg-[#F0E6D9]"
              />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-3xl border border-[#EADFD2] bg-white p-10 text-center">
            <p className="font-semibold text-[#392923]">
              We couldn&apos;t load your recipes.
            </p>
            <button
              type="button"
              onClick={() => setFavourites((current) => [...current])}
              className="mt-4 rounded-full bg-[#E85D3F] px-6 py-3 font-semibold text-white"
            >
              Try again
            </button>
          </div>
        ) : recipes.length === 0 ? (
          <div className="rounded-3xl border border-[#EADFD2] bg-white px-6 py-16 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF0E9] text-[#E85D3F]">
              <Heart size={30} />
            </div>

            <h2 className="font-serif text-2xl font-bold text-[#392923]">
              No favourites yet
            </h2>

            <p className="mx-auto mt-3 max-w-md text-[#82736C]">
              When you find a recipe you love, tap the heart icon to save it
              here.
            </p>

            <Link
              href="/recipes"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#E85D3F] px-6 py-3 font-semibold text-white transition hover:bg-[#D94D32]"
            >
              Explore recipes <ArrowRight size={17} />
            </Link>
          </div>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {recipes.map((recipe) => (
              <article
                key={recipe.id}
                className="group overflow-hidden rounded-3xl border border-[#EADFD2] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative">
                  <Link href={`/recipes/${recipe.id}`}>
                    <img
                      src={recipe.image}
                      alt={recipe.name}
                      className="h-60 w-full object-cover"
                    />
                  </Link>

                  <button
                    type="button"
                    onClick={() => removeFavourite(recipe.id)}
                    aria-label={`Remove ${recipe.name} from favourites`}
                    title="Remove from favourites"
                    className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#E85D3F] shadow-md transition hover:scale-110"
                  >
                    <Heart size={20} fill="currentColor" />
                  </button>
                </div>

                <div className="p-5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#78A66A]">
                    {recipe.cuisine}
                  </p>

                  <Link href={`/recipes/${recipe.id}`}>
                    <h2 className="mt-2 font-serif text-xl font-bold text-[#392923] transition group-hover:text-[#E85D3F]">
                      {recipe.name}
                    </h2>
                  </Link>

                  <div className="mt-4 flex items-center justify-between text-sm text-[#82736C]">
                    <span className="flex items-center gap-1">
                      <Star size={15} className="text-[#E8A23A]" />
                      {recipe.rating}
                    </span>

                    <span className="flex items-center gap-1">
                      <Clock3 size={15} />
                      {recipe.cookTimeMinutes} min
                    </span>

                    <span>{recipe.difficulty}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeFavourite(recipe.id)}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#B65B48] transition hover:text-[#E85D3F]"
                  >
                    <Trash2 size={15} />
                    Remove from favourites
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
