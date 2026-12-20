
import type { Paginated, Recipe, RecipeSummary } from "./types";

const API_BASE_URL = "https://dummyjson.com/recipes";

// Get all recipes
export async function getRecipes(): Promise<Paginated<RecipeSummary>> {
  const response = await fetch(`${API_BASE_URL}?limit=12`);

  if (!response.ok) {
    throw new Error("Failed to fetch recipes");
  }

  return response.json();
}

// Get one recipe by its ID
export async function getRecipe(id: string): Promise<Recipe> {
  const response = await fetch(`${API_BASE_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Recipe not found");
  }

  return response.json();
}

// Search recipes by name
export async function searchRecipes(
  query: string
): Promise<Paginated<RecipeSummary>> {
  const response = await fetch(
    `${API_BASE_URL}/search?q=${encodeURIComponent(query)}`
  );

  if (!response.ok) {
    throw new Error("Failed to search recipes");
  }

  return response.json();
}

// Get all recipe tags
export async function getRecipeTags(): Promise<string[]> {
  const response = await fetch(`${API_BASE_URL}/tags`);

  if (!response.ok) {
    throw new Error("Failed to fetch recipe tags");
  }

  return response.json();
}

// Get recipes by tag
export async function getRecipesByTag(
  tag: string
): Promise<Paginated<RecipeSummary>> {
  const response = await fetch(
    `${API_BASE_URL}/tag/${encodeURIComponent(tag)}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch recipes by tag");
  }

  return response.json();
}

// Get recipes by meal type
export async function getRecipesByMealType(
  mealType: string
): Promise<Paginated<RecipeSummary>> {
  const response = await fetch(
    `${API_BASE_URL}/meal-type/${encodeURIComponent(mealType)}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch recipes by meal type");
  }

  return response.json();
}
