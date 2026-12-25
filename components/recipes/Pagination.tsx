
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

export default function Pagination({
  currentPage,
  totalPages,
}: PaginationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  function goToPage(page: number) {
    const params = new URLSearchParams(searchParams.toString());

    if (page === 1) {
      params.delete("page");
    } else {
      params.set("page", String(page));
    }

    const queryString = params.toString();

    router.push(
      queryString ? `/recipes?${queryString}` : "/recipes"
    );

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (totalPages <= 1) {
    return null;
  }

  return (
    <nav
      aria-label="Recipe pagination"
      className="mt-12 flex flex-wrap items-center justify-center gap-2"
    >
      <button
        type="button"
        onClick={() => goToPage(currentPage - 1)}
        disabled={currentPage === 1}
        className="flex items-center gap-2 rounded-xl border border-[#EADFD2] bg-white px-4 py-3 text-sm font-medium text-[#76665B] transition hover:border-[#E85D3F] hover:text-[#E85D3F] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft size={17} />
        Previous
      </button>

      {Array.from({ length: totalPages }, (_, index) => index + 1).map(
        (page) => (
          <button
            key={page}
            type="button"
            onClick={() => goToPage(page)}
            aria-current={currentPage === page ? "page" : undefined}
            className={`h-11 min-w-11 rounded-xl px-3 text-sm font-semibold transition ${
              currentPage === page
                ? "bg-[#E85D3F] text-white"
                : "border border-[#EADFD2] bg-white text-[#76665B] hover:border-[#E85D3F] hover:text-[#E85D3F]"
            }`}
          >
            {page}
          </button>
        )
      )}

      <button
        type="button"
        onClick={() => goToPage(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="flex items-center gap-2 rounded-xl border border-[#EADFD2] bg-white px-4 py-3 text-sm font-medium text-[#76665B] transition hover:border-[#E85D3F] hover:text-[#E85D3F] disabled:cursor-not-allowed disabled:opacity-40"
      >
        Next
        <ChevronRight size={17} />
      </button>
    </nav>
  );
}
