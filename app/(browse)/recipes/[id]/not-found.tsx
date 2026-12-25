
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CookingPot,
  Search,
} from "lucide-react";

export default function RecipeNotFound() {
  return (
    <main className="relative flex min-h-[75vh] items-center justify-center overflow-hidden bg-[#FFF8ED] px-5 py-20">

      {/* Decorative background elements */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#FCE5D9] opacity-60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-[#EAF2E6] opacity-70 blur-3xl" />

      <div className="relative mx-auto w-full max-w-3xl text-center">

        {/* Icon */}
        <div className="mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-[#EADFD2]">
          <CookingPot size={30} className="text-[#E85D3F]" />
        </div>

        {/* 404 number */}
        <div className="relative">
          <h1 className="select-none font-serif text-[130px] font-black leading-none tracking-tight text-[#E85D3F] sm:text-[190px]">
            404
          </h1>

          <span className="absolute -right-2 top-5 rotate-12 rounded-full bg-[#78A66A] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-sm sm:right-20">
            Oops!
          </span>
        </div>

        {/* Message */}
        <div className="mt-5">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#78A66A]">
            Recipe not found
          </p>

          <h2 className="mt-4 font-serif text-3xl font-bold leading-tight text-[#392923] sm:text-4xl">
            Looks like this recipe
            <br className="hidden sm:block" />
            is off the menu!
          </h2>

          <p className="mx-auto mt-5 max-w-md text-sm leading-7 text-[#82736C] sm:text-base">
            We couldn't find the recipe you're looking for.
            Maybe it has moved, or the link isn't correct.
            Let's help you find something delicious instead.
          </p>
        </div>

        {/* Actions */}
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/recipes"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#E85D3F] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#CF4D33] sm:w-auto"
          >
            <Search size={17} />
            Explore recipes
            <ArrowUpRight size={16} />
          </Link>

          <Link
            href="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#EADFD2] bg-white px-7 py-3.5 text-sm font-semibold text-[#76665B] transition hover:-translate-y-0.5 hover:border-[#E85D3F] hover:text-[#E85D3F] sm:w-auto"
          >
            <ArrowLeft size={17} />
            Back to home
          </Link>
        </div>

        {/* Footer detail */}
        <p className="mt-14 text-xs font-medium tracking-wide text-[#B2A398]">
          IGIKONI · GOOD FOOD IS ALWAYS WORTH FINDING
        </p>

      </div>
    </main>
  );
}
