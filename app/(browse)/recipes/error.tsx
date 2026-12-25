
"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

interface RecipesErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function RecipesError({
  error,
  reset,
}: RecipesErrorProps) {
  useEffect(() => {
    console.error("Recipes page error:", error);
  }, [error]);

  return (
    <div className="flex min-h-[50vh] items-center justify-center px-5 py-16">
      <div className="w-full max-w-md rounded-3xl border border-[#EADFD2] bg-white p-8 text-center shadow-sm sm:p-10">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF1E6]">
          <AlertTriangle size={30} className="text-[#E85D3F]" />
        </div>

        <span className="mt-6 block text-xs font-bold uppercase tracking-[0.2em] text-[#E85D3F]">
          Something went wrong
        </span>

        <h2 className="mt-3 font-serif text-2xl font-bold text-[#392923]">
          We couldn't load the recipes
        </h2>

        <p className="mt-3 text-sm leading-7 text-[#82736C]">
          Something unexpected happened while preparing your recipes.
          Please try again.
        </p>

        {error.digest && (
          <p className="mt-4 text-xs text-[#A69A90]">
            Error reference: {error.digest}
          </p>
        )}

        <button
          onClick={() => reset()}
          className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#E85D3F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#CF4D33]"
        >
          <RefreshCw size={17} />
          Try again
        </button>

      </div>
    </div>
  );
}
