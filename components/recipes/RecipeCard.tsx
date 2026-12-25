
import Image from "next/image";
import Link from "next/link";
import { Clock3, Star } from "lucide-react";
import type { RecipeSummary } from "@/lib/types";
import FavouriteButton from "./FavouriteButton";

interface RecipeCardProps {
  recipe: RecipeSummary;
}

export default function RecipeCard({ recipe }: RecipeCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-[#E9DED3] bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative">
        <Link
          href={`/recipes/${recipe.id}`}
          aria-label={`View ${recipe.name} recipe`}
          className="block"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-[#E8D5C5]">
            <Image
              src={recipe.image}
              alt={recipe.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />

            <span className="absolute left-4 top-4 rounded-full bg-[#F6EFE6] px-3 py-1 text-xs font-semibold text-[#542B35]">
              {recipe.cuisine}
            </span>
          </div>
        </Link>

        <FavouriteButton
          recipeId={recipe.id}
          className="absolute right-4 top-4 z-10 h-10 w-10 shadow-md"
        />
      </div>

      <Link
        href={`/recipes/${recipe.id}`}
        className="block p-5 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#E85D3F]"
      >
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="text-xs font-medium uppercase tracking-wider text-[#C98268]">
            {recipe.difficulty}
          </span>

          <span className="flex items-center gap-1 text-sm font-medium text-[#332522]">
            <Star size={15} className="fill-[#C98268] text-[#C98268]" />
            {recipe.rating}
          </span>
        </div>

        <h3 className="line-clamp-2 font-serif text-xl font-semibold text-[#542B35] transition-colors group-hover:text-[#C98268]">
          {recipe.name}
        </h3>

        <div className="mt-4 flex items-center gap-2 text-sm text-[#82736C]">
          <Clock3 size={16} />
          <span>Discover this recipe</span>
        </div>
      </Link>
    </article>
  );
}
