
import type { RecipeSummary } from "@/lib/types";
import RecipeCard from "./RecipeCard";

interface RecipeGridProps {
  recipes: RecipeSummary[];
}

export default function RecipeGrid({ recipes }: RecipeGridProps) {
  if (recipes.length === 0) {
    return (
      <div className="rounded-3xl border border-[#EADFD2] bg-white px-6 py-16 text-center">
        <h2 className="font-serif text-2xl font-bold text-[#392923]">
          No recipes found
        </h2>

        <p className="mt-3 text-sm leading-6 text-[#82736C]">
          We couldn't find any recipes to display. Try exploring another category.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
}
