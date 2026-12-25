
"use client";

import { useState } from "react";
import { Minus, Plus, Users } from "lucide-react";

interface ServingsCalculatorProps {
  originalServings: number;
}

export default function ServingsCalculator({
  originalServings,
}: ServingsCalculatorProps) {
  const safeOriginalServings = Math.max(1, originalServings);
  const [servings, setServings] = useState(safeOriginalServings);

  const multiplier = servings / safeOriginalServings;

  function decreaseServings() {
    setServings((current) => Math.max(1, current - 1));
  }

  function increaseServings() {
    setServings((current) => current + 1);
  }

  return (
    <div className="rounded-2xl border border-[#EADFD2] bg-[#FFF8ED] p-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-[#392923]">
            <Users size={19} className="text-[#E85D3F]" />
            <h3 className="font-semibold">Adjust servings</h3>
          </div>

          <p className="mt-1 text-xs text-[#82736C]">
            Change the recipe size to suit your table.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={decreaseServings}
            disabled={servings <= 1}
            aria-label="Decrease servings"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EADFD2] bg-white text-[#392923] transition hover:border-[#E85D3F] hover:text-[#E85D3F] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Minus size={16} />
          </button>

          <span
            className="min-w-8 text-center text-lg font-bold text-[#392923]"
            aria-live="polite"
          >
            {servings}
          </span>

          <button
            type="button"
            onClick={increaseServings}
            aria-label="Increase servings"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EADFD2] bg-white text-[#392923] transition hover:border-[#E85D3F] hover:text-[#E85D3F]"
          >
            <Plus size={16} />
          </button>
        </div>
      </div>

      <div className="mt-4 rounded-xl bg-white px-4 py-3">
        <p className="text-sm text-[#82736C]">
          Recipe size multiplier
        </p>

        <p className="mt-1 font-semibold text-[#E85D3F]">
          ×{multiplier.toFixed(2)}
        </p>

        <p className="mt-1 text-xs leading-5 text-[#82736C]">
          Original recipe: {safeOriginalServings} servings.
          Ingredient quantities should be multiplied by{" "}
          {multiplier.toFixed(2)} to match your selected servings.
        </p>
      </div>
    </div>
  );
}
