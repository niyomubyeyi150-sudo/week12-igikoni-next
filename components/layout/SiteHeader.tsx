
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Heart,
  Search,
  Menu,
  X,
} from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Recipes", href: "/recipes" },
  { name: "Our Story", href: "/about" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#F0E2D3] bg-[#FFF8ED]/95 backdrop-blur-lg">

      <div className="mx-auto flex min-h-[82px] max-w-[1440px] items-center justify-between gap-3 px-4 py-3 sm:min-h-[96px] sm:px-6 lg:px-10">

        {/* IGIKONI LOGO */}
        <Link
          href="/"
          aria-label="Igikoni home"
          onClick={() => setMenuOpen(false)}
          className="group flex min-w-0 shrink items-center gap-2 sm:gap-3"
        >
          <svg
            viewBox="0 0 100 100"
            className="h-12 w-12 shrink-0 sm:h-16 sm:w-16 lg:h-[72px] lg:w-[72px]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            {/* Chef hat */}
            <path
              d="M24 42C16 42 11 36 11 28C11 20 17 14 25 14C28 5 37 2 45 7C52 0 65 3 69 13C79 11 87 19 87 28C87 36 81 42 73 42H24Z"
              stroke="#E85D3F"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Hat base */}
            <path
              d="M25 43V51C25 58 31 63 38 63H62C69 63 75 58 75 51V43"
              stroke="#E85D3F"
              strokeWidth="5"
              strokeLinecap="round"
            />

            {/* Plate */}
            <path
              d="M14 73C30 57 64 56 84 72C72 88 34 94 14 73Z"
              fill="#E85D3F"
            />

            {/* Fork */}
            <path
              d="M43 62L59 82M38 58L45 68M44 55L51 65M50 53L57 63"
              stroke="#FFF8ED"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Mango yellow accent */}
            <path
              d="M5 82C24 96 67 100 94 79"
              stroke="#FFBE45"
              strokeWidth="5"
              strokeLinecap="round"
            />

            {/* Fresh leaf */}
            <path
              d="M13 59C5 53 5 44 7 40C16 43 21 49 20 58"
              fill="#78A66A"
            />
          </svg>

          <span className="flex min-w-0 flex-col">
            <span className="whitespace-nowrap font-serif text-[25px] font-bold leading-none tracking-[-1.5px] text-[#392923] transition-colors group-hover:text-[#E85D3F] sm:text-[34px] lg:text-[39px]">
              Igikoni<span className="text-[#E85D3F]">.</span>
            </span>

            <span className="mt-1.5 whitespace-nowrap text-[7px] font-medium uppercase tracking-[0.13em] text-[#82736C] sm:text-[9px] sm:tracking-[0.17em]">
              Taste the Difference
            </span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-5 lg:flex xl:gap-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-[#62534A] transition-colors hover:text-[#E85D3F]"
            >
              {item.name}
            </Link>
          ))}

          <Link
            href="/favourites"
            className="flex items-center gap-2 text-sm font-medium text-[#62534A] transition-colors hover:text-[#E85D3F]"
          >
            <Heart size={18} />
            Favourites
          </Link>
        </nav>

        {/* DESKTOP ACTIONS */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          <Link
            href="/recipes"
            aria-label="Search recipes"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#E85D3F] transition-colors hover:bg-[#F6C5A5]/40"
          >
            <Search size={19} />
          </Link>

          <Link
            href="/recipes"
            className="flex items-center gap-2 rounded-full bg-[#E85D3F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#CB4931]"
          >
            Explore
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* MOBILE ACTIONS */}
        <div className="flex shrink-0 items-center gap-1 lg:hidden">
          <Link
            href="/favourites"
            aria-label="Favourite recipes"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#E85D3F] transition-colors hover:bg-[#F6C5A5]/40"
          >
            <Heart size={20} />
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#392923] transition-colors hover:bg-[#F6C5A5]/40"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-[#F0E2D3] bg-[#FFF8ED] px-5 py-5 lg:hidden"
        >
          <div className="mx-auto flex max-w-[1440px] flex-col gap-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-4 py-3 text-sm font-medium text-[#392923] transition-colors hover:bg-[#F6C5A5]/40 hover:text-[#E85D3F]"
              >
                {item.name}
              </Link>
            ))}

            <Link
              href="/favourites"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-medium text-[#392923] transition-colors hover:bg-[#F6C5A5]/40 hover:text-[#E85D3F]"
            >
              <Heart size={17} />
              Favourites
            </Link>

            <Link
              href="/recipes"
              onClick={() => setMenuOpen(false)}
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#E85D3F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#CB4931]"
            >
              Explore Recipes
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
