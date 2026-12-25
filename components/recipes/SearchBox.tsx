
"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";

interface SearchBoxProps {
  initialQuery?: string;
}

export default function SearchBox({
  initialQuery = "",
}: SearchBoxProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);

  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const searchTerm = query.trim();

    if (!searchTerm) {
      router.push("/recipes");
      return;
    }

    router.push(`/recipes?q=${encodeURIComponent(searchTerm)}`);
  }

  return (
    <form
      onSubmit={handleSearch}
      className="flex w-full max-w-2xl items-center gap-3 rounded-2xl border border-[#E9DED3] bg-white p-2 shadow-sm transition focus-within:border-[#E85D3F] focus-within:ring-2 focus-within:ring-[#E85D3F]/10"
    >
      <Search
        size={21}
        className="ml-3 shrink-0 text-[#A18E81]"
      />

      <input
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="What would you like to cook today?"
        aria-label="Search recipes"
        className="min-w-0 flex-1 bg-transparent py-3 text-sm text-[#392923] outline-none placeholder:text-[#A18E81]"
      />

      <button
        type="submit"
        className="rounded-xl bg-[#E85D3F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#CF4D33]"
      >
        Search
      </button>
    </form>
  );
}
