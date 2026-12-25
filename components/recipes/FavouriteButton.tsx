
"use client";

import { Heart } from "lucide-react";
import { useLocalStorage } from "@/hooks/useLocalStorage";

interface FavouriteButtonProps {
  recipeId: number;
  className?: string;
}

export default function FavouriteButton({
  recipeId,
  className = "",
}: FavouriteButtonProps) {
  const [favourites, setFavourites] = useLocalStorage<number[]>(
    "igikoni-favourites",
    []
  );

  const isFavourite = favourites.includes(recipeId);

  function toggleFavourite() {
    setFavourites((current) =>
      current.includes(recipeId)
        ? current.filter((id) => id !== recipeId)
        : [...current, recipeId]
    );
  }

  return (
    <button
      type="button"
      onClick={toggleFavourite}
      aria-label={
        isFavourite ? "Remove from favourites" : "Add to favourites"
      }
      aria-pressed={isFavourite}
      title={isFavourite ? "Remove from favourites" : "Add to favourites"}
      className={`inline-flex items-center justify-center rounded-full transition-all hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E85D3F] ${
        isFavourite
          ? "bg-[#FFF0E9] text-[#E85D3F]"
          : "bg-white/90 text-[#82736C] hover:bg-[#FFF0E9] hover:text-[#E85D3F]"
      } ${className}`}
    >
      <Heart
        size={20}
        fill={isFavourite ? "currentColor" : "none"}
        strokeWidth={2}
      />
    </button>
  );
}
