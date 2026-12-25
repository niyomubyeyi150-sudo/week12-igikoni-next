
import { Search } from "lucide-react";

export default function RecipesLoading() {
  return (
    <div className="mx-auto max-w-7xl animate-pulse">

      {/* Page heading */}
      <div className="mb-8">
        <div className="mb-4 h-3 w-44 rounded-full bg-[#EADFD2]" />

        <div className="h-10 w-64 rounded-xl bg-[#EADFD2] sm:w-96" />

        <div className="mt-4 h-4 w-full max-w-xl rounded-full bg-[#F0E8DE]" />
        <div className="mt-2 h-4 w-3/4 max-w-md rounded-full bg-[#F0E8DE]" />
      </div>

      {/* Search skeleton */}
      <div className="mb-10 flex h-14 items-center gap-3 rounded-2xl border border-[#EADFD2] bg-white px-5">
        <Search size={20} className="text-[#C9BBAE]" />
        <div className="h-3 w-40 rounded-full bg-[#F0E8DE]" />
      </div>

      {/* Results count */}
      <div className="mb-6 h-4 w-36 rounded-full bg-[#EADFD2]" />

      {/* Recipe cards skeleton */}
      <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 12 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-[#EADFD2] bg-white"
          >
            {/* Recipe image placeholder */}
            <div className="aspect-[4/3] bg-[#F0E8DE]" />

            {/* Card content */}
            <div className="space-y-4 p-5">
              <div className="h-3 w-24 rounded-full bg-[#EADFD2]" />

              <div className="h-5 w-4/5 rounded-full bg-[#EADFD2]" />

              <div className="flex items-center justify-between">
                <div className="h-3 w-16 rounded-full bg-[#F0E8DE]" />
                <div className="h-3 w-20 rounded-full bg-[#F0E8DE]" />
              </div>

              <div className="h-3 w-2/3 rounded-full bg-[#F0E8DE]" />
            </div>
          </div>
        ))}
      </div>

      {/* Loading message */}
      <p className="mt-10 text-center text-sm font-medium text-[#82736C]">
        Preparing something delicious for you...
      </p>
    </div>
  );
}
