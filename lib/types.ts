
export interface RecipeSummary {
  id: number;
  name: string;
  image: string;
  cuisine: string;
  difficulty: string;
  rating: number;
  mealType: string[];
}

export interface Recipe extends RecipeSummary {
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  servings: number;
  caloriesPerServing: number;
  tags: string[];
  userId: number;
  reviewCount: number;
}

export interface Paginated<T> {
  recipes: T[];
  total: number;
  skip: number;
  limit: number;
}
