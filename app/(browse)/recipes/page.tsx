
import type { Metadata } from "next";
import { Suspense } from "react";
import { getRecipes } from "@/lib/api";
import RecipeGrid from "@/components/recipes/RecipeGrid";
import SearchBox from "@/components/recipes/SearchBox";
import Pagination from "@/components/recipes/Pagination";

export const metadata: Metadata = {
  title: "Explore Recipes",
  description:
    "Explore delicious recipes from different cuisines and discover your next favourite meal.",
};

interface RecipesPageProps {
  searchParams: Promise<{
    q?: string;
    page?: string;
  }>;
}

async function RecipesContent({
  searchParams,
}: RecipesPageProps) {
  const params = await searchParams;

  const query = params.q?.trim() ?? "";
  const requestedPage = Number(params.page);
  const currentPage =
    Number.isInteger(requestedPage) && requestedPage > 0
      ? requestedPage
      : 1;

  const data = await getRecipes({
    q: query,
    page: currentPage,
  });

  const totalPages = Math.ceil(data.total / data.pageSize);

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-8">
        <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#E85D3F]">
          Find your next favourite
        </span>

        <h1 className="mt-3 font-serif text-4xl font-bold text-[#392923] sm:text-5xl">
          {query ? "Search results" : "Explore recipes"}
        </h1>

        <p className="mt-4 max-w-2xl leading-7 text-[#76665B]">
          {query
            ? `Discover recipes matching "${query}".`
            : "From quick everyday meals to exciting new dishes, discover recipes that bring more flavour to your kitchen."}
        </p>
      </div>

      <div className="mb-10">
        <SearchBox initialQuery={query} />
      </div>

      <p className="mb-6 text-sm font-medium text-[#82736C]">
        Showing {data.items.length} of {data.total} recipes
      </p>

      <RecipeGrid recipes={data.items} />

      <Pagination
        currentPage={data.page}
        totalPages={totalPages}
      />
    </div>
  );
}

export default function RecipesPage({
  searchParams,
}: RecipesPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl py-16 text-center">
          <p className="text-sm font-medium text-[#82736C]">
            Preparing delicious recipes...
          </p>
        </div>
      }
    >
      <RecipesContent searchParams={searchParams} />
    </Suspense>
  );
}
