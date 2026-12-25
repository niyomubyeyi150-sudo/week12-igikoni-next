
import "server-only";

import { cacheLife } from "next/cache";
import type { Paginated, Recipe, RecipeSummary } from "./types";

const API_BASE_URL = "https://dummyjson.com/recipes";

export const PAGE_SIZE = 12;
export const STATIC_RECIPE_COUNT = 30;

const SUMMARY_FIELDS =
  "name,image,cuisine,difficulty,rating,cookTimeMinutes";

type RecipesResponse<T> = {
  recipes: T[];
  total: number;
  skip: number;
  limit: number;
};

// Reusable cached API request function
async function get<T>(url: string): Promise<T> {
  "use cache";

  cacheLife("hours");

  const response = await fetch(url);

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

// Get the first 30 recipes for static page generation
export async function getStaticRecipes(): Promise<RecipeSummary[]> {
  const pages = await Promise.all([
    getRecipes({ page: 1 }),
    getRecipes({ page: 2 }),
    getRecipes({ page: 3 }),
  ]);

  return pages
    .flatMap((page) => page.items)
    .slice(0, STATIC_RECIPE_COUNT);
}

// Get one recipe by ID, returning null when it doesn't exist
async function getRecipeById(id: string): Promise<Recipe | null> {
  "use cache";

  cacheLife("hours");

  const response = await fetch(`${API_BASE_URL}/${id}`);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Recipes API error (${response.status})`);
  }

  return response.json() as Promise<Recipe>;
}

export async function getRecipe(
  id: string
): Promise<Recipe | null> {
  return getRecipeById(id);
}

// Get all recipe tags
export async function getTags(): Promise<string[]> {
  return get<string[]>(`${API_BASE_URL}/tags`);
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
