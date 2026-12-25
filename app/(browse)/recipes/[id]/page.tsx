
import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Clock3,
  CookingPot,
  Star,
  Users,
  ChefHat,
} from "lucide-react";

import {
  getRecipe,
  getStaticRecipes,
} from "@/lib/api";

import FavouriteButton from "@/components/recipes/FavouriteButton";

interface RecipePageProps {
  params: Promise<{
    id: string;
  }>;
}

// Generate the first 30 recipe pages at build time
export async function generateStaticParams() {
  const recipes = await getStaticRecipes();

  return recipes.map((recipe) => ({
    id: String(recipe.id),
  }));
}

// Generate dynamic page metadata
export async function generateMetadata({
  params,
}: RecipePageProps): Promise<Metadata> {
  const { id } = await params;
  const recipe = await getRecipe(id);

  if (!recipe) {
    return {
      title: "Recipe Not Found",
    };
  }

  const totalTime =
    recipe.prepTimeMinutes + recipe.cookTimeMinutes;

  const description = `A ${recipe.difficulty} ${recipe.cuisine} recipe ready in ${totalTime} minutes.`;

  return {
    title: recipe.name,
    description,
    openGraph: {
      title: recipe.name,
      description,
      images: [recipe.image],
    },
  };
}

// Recipe page with Suspense loading state
export default function RecipeDetailPage({
  params,
}: RecipePageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-6xl py-24 text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#EADFD2] border-t-[#E85D3F]" />

          <p className="text-sm font-medium text-[#82736C]">
            Preparing your recipe...
          </p>
        </div>
      }
    >
      <RecipeDetailContent params={params} />
    </Suspense>
  );
}

// Fetch and display recipe information
async function RecipeDetailContent({
  params,
}: RecipePageProps) {
  const { id } = await params;
  const recipe = await getRecipe(id);

  if (!recipe) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-6xl">

      {/* Back navigation */}
      <Link
        href="/recipes"
        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#82736C] transition hover:text-[#E85D3F]"
      >
        <ArrowLeft size={17} />
        Back to recipes
      </Link>

      {/* Recipe introduction */}
      <section className="grid gap-10 lg:grid-cols-2 lg:items-center">

        {/* Recipe image */}
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-[#EADFD2]">
          <Image
            src={recipe.image}
            alt={recipe.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        {/* Recipe information */}
        <div>
          <div className="mb-5 flex flex-wrap gap-2">
            <span className="rounded-full bg-[#EAF2E6] px-4 py-2 text-xs font-semibold text-[#527E48]">
              {recipe.cuisine}
            </span>

            <span className="rounded-full bg-[#FFF1E6] px-4 py-2 text-xs font-semibold text-[#E85D3F]">
              {recipe.difficulty}
            </span>
          </div>

          {/* Recipe title and favourite button */}
          <div className="flex items-start justify-between gap-4">
            <h1 className="font-serif text-4xl font-bold leading-tight text-[#392923] sm:text-5xl">
              {recipe.name}
            </h1>

            <FavouriteButton
              recipeId={recipe.id}
              className="h-12 w-12 shrink-0 border border-[#EADFD2] shadow-sm"
            />
          </div>

          <p className="mt-5 max-w-xl leading-7 text-[#82736C]">
            Discover the ingredients, preparation and cooking
            instructions for this delicious recipe.
          </p>

          {/* Recipe statistics */}
          <div className="mt-7 grid grid-cols-2 gap-5 border-y border-[#EADFD2] py-6 sm:grid-cols-4">

            <div>
              <div className="flex items-center gap-2 text-[#E85D3F]">
                <Star size={18} className="fill-current" />
                <span className="font-bold text-[#392923]">
                  {recipe.rating}
                </span>
              </div>

              <p className="mt-1 text-xs text-[#82736C]">
                Rating
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-[#E85D3F]">
                <Clock3 size={18} />
                <span className="font-bold text-[#392923]">
                  {recipe.prepTimeMinutes} min
                </span>
              </div>

              <p className="mt-1 text-xs text-[#82736C]">
                Preparation
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-[#E85D3F]">
                <CookingPot size={18} />
                <span className="font-bold text-[#392923]">
                  {recipe.cookTimeMinutes} min
                </span>
              </div>

              <p className="mt-1 text-xs text-[#82736C]">
                Cooking
              </p>
            </div>

            <div>
              <div className="flex items-center gap-2 text-[#E85D3F]">
                <Users size={18} />
                <span className="font-bold text-[#392923]">
                  {recipe.servings}
                </span>
              </div>

              <p className="mt-1 text-xs text-[#82736C]">
                Servings
              </p>
            </div>

          </div>

          {/* Meal types */}
          <div className="mt-6 flex items-center gap-3 text-sm text-[#82736C]">
            <ChefHat size={19} className="shrink-0 text-[#78A66A]" />

            <span>
              {recipe.mealType.join(" · ")}
            </span>
          </div>
        </div>
      </section>

      {/* Ingredients and instructions */}
      <section className="mt-16 grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">

        {/* Ingredients */}
        <div className="h-fit rounded-3xl border border-[#EADFD2] bg-white p-7 sm:p-9">
          <div className="mb-7">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E85D3F]">
              What you need
            </span>

            <h2 className="mt-2 font-serif text-2xl font-bold text-[#392923]">
              Ingredients
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#82736C]">
              Everything you need to prepare this dish.
            </p>
          </div>

          <ul className="space-y-4">
            {recipe.ingredients.map((ingredient, index) => (
              <li
                key={index}
                className="flex items-start gap-3 border-b border-[#F1EAE2] pb-4 text-sm leading-6 text-[#76665B] last:border-0 last:pb-0"
              >
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#78A66A]" />

                <span>{ingredient}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Cooking instructions */}
        <div>
          <div className="mb-7">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#E85D3F]">
              Let's get cooking
            </span>

            <h2 className="mt-2 font-serif text-2xl font-bold text-[#392923]">
              Cooking instructions
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#82736C]">
              Follow these steps to create your delicious meal.
            </p>
          </div>

          <div className="space-y-6">
            {recipe.instructions.map((instruction, index) => (
              <div key={index} className="flex gap-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FCE5D9] font-serif text-lg font-bold text-[#E85D3F]">
                  {index + 1}
                </span>

                <p className="pt-2 text-sm leading-7 text-[#76665B]">
                  {instruction}
                </p>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* Recipe tags */}
      {recipe.tags.length > 0 && (
        <section className="mt-14 border-t border-[#EADFD2] pt-8">
          <h2 className="font-serif text-xl font-bold text-[#392923]">
            Recipe inspiration
          </h2>

          <div className="mt-4 flex flex-wrap gap-2">
            {recipe.tags.map((tag) => (
              <Link
                key={tag}
                href={"/tags/" + encodeURIComponent(tag)}
                className="rounded-full bg-[#EAF2E6] px-4 py-2 text-xs font-medium capitalize text-[#527E48] transition hover:bg-[#78A66A] hover:text-white"
              >
                {tag}
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Explore more recipes */}
      <div className="mt-12 border-t border-[#EADFD2] py-8">
        <Link
          href="/recipes"
          className="inline-flex items-center gap-2 rounded-xl bg-[#E85D3F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#CF4D33]"
        >
          <ArrowLeft size={17} />
          Explore more recipes
        </Link>
      </div>

    </article>
  );
}
