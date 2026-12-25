
import "server-only";

import type { Paginated, Recipe, RecipeSummary } from "./types";

const API_BASE_URL = "https://dummyjson.com/recipes";

export const PAGE_SIZE = 24;

const SUMMARY_FIELDS =
  "name,image,cuisine,difficulty,rating,cookTimeMinutes";

type RecipesResponse<T> = {
  recipes: T[];
  total: number;
  skip: number;
  limit: number;
};

// Reusable API request function
async function get<T>(
  url: string,
  revalidate = 3600
): Promise<T> {
  const response = await fetch(url, {
    next: { revalidate },
  });

  if (!response.ok) {
    throw new Error(`Recipes API error (${response.status})`);
  }

  return response.json() as Promise<T>;
}

// Get recipes with optional search and pagination

export async function getRecipes({
  q,
  page = 1,
}: {
  q?: string;
  page?: number;
} = {}): Promise<Paginated<RecipeSummary>> {
  const currentPage = Number.isFinite(page)
    ? Math.max(1, Math.floor(page))
    : 1;

  const skip = (currentPage - 1) * PAGE_SIZE;
  const query = q?.trim();

  const endpoint = query
    ? `${API_BASE_URL}/search`
    : API_BASE_URL;

  const params = new URLSearchParams({
    limit: String(PAGE_SIZE),
    skip: String(skip),
    select: SUMMARY_FIELDS,
  });

  if (query) {
    params.set("q", query);
  }

  const url = `${endpoint}?${params.toString()}`;

  const data = await get<RecipesResponse<RecipeSummary>>(url);

  return {
    items: data.recipes,
    total: data.total,
    page: currentPage,
    pageSize: PAGE_SIZE,
  };
}


// Get one recipe by ID
export async function getRecipe(
  id: string
): Promise<Recipe | null> {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    next: { revalidate: 3600 },
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(
      `Recipes API error (${response.status})`
    );
  }

  return response.json() as Promise<Recipe>;
}

// Get all recipe tags
export async function getTags(): Promise<string[]> {
  return get<string[]>(`${API_BASE_URL}/tags`, 86400);
}

// Get recipes by tag
export async function getByTag(
  tag: string
): Promise<RecipeSummary[]> {
  const data = await get<RecipesResponse<RecipeSummary>>(
    `${API_BASE_URL}/tag/${encodeURIComponent(tag)}`
  );

  return data.recipes;
}

// Get recipes by meal type
export async function getByMealType(
  type: string
): Promise<RecipeSummary[]> {
  const data = await get<RecipesResponse<RecipeSummary>>(
    `${API_BASE_URL}/meal-type/${encodeURIComponent(type)}`
  );

  return data.recipes;
}
