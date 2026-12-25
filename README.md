# Igikoni — Recipe Discovery Platform

**Week 12 · Workshop 1 — Advanced Frontend Web Development**

Igikoni (meaning *kitchen*) is a multi-page recipe discovery website built with Next.js 16, React, TypeScript, and Tailwind CSS v4. It allows users to explore recipes, search for meals, view detailed cooking instructions, and save their favourite recipes.

The project uses the [DummyJSON Recipes API](https://dummyjson.com/recipes) to retrieve recipe information.

---

## 1. Project Overview

Igikoni was developed to practise the concepts covered in Week 12:

- Next.js App Router and file-based routing.
- Route groups and nested layouts.
- Server Components and Client Components.
- Server-side data fetching and caching.
- Dynamic routes and metadata generation.
- Search and URL-based pagination.
- Loading states, error boundaries, and 404 pages.
- Client-side interactivity using React hooks.
- Browser localStorage for persistent favourites.
- Production builds and route rendering.

### Main Features

- Responsive homepage with food categories and brand information.
- Recipe discovery and search.
- Recipe detail pages with ingredients and instructions.
- Recipe ratings, cooking times, and difficulty information.
- Save and remove favourite recipes.
- Favourites collection stored in the browser.
- Browse navigation for meal categories and popular tags.
- Loading skeletons and custom error and not-found pages.

---

## 2. Technologies Used

| Technology | Purpose |
|---|---|
| Next.js 16.5.3 | App framework and routing |
| React 19.3.1 | User interface |
| TypeScript 5 | Static typing |
| Tailwind CSS 4 | Styling and responsive layouts |
| Lucide React | Icons |
| DummyJSON API | Recipe data |
| Browser localStorage | Saving favourite recipe IDs |
| Git and GitHub | Version control |

---

## 3. Getting Started

### Requirements

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/niyomubyeyi150-sudo/week12-igikoni-next.git
```

Navigate into the project:

```bash
cd igikoni
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open:

http://localhost:3000

### Available Commands

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs ESLint |

---

## 4. Project Structure

```text
igikoni/
│
├── app/
│   ├── (browse)/
│   │   ├── favourites/
│   │   │   └── page.tsx
│   │   │
│   │   ├── recipes/
│   │   │   ├── [id]/
│   │   │   │   ├── page.tsx
│   │   │   │   └── not-found.tsx
│   │   │   ├── page.tsx
│   │   │   ├── loading.tsx
│   │   │   └── error.tsx
│   │   │
│   │   └── layout.tsx
│   │
│   ├── about/
│   │   └── page.tsx
│   │
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── page.tsx
│
├── components/
│   ├── layout/
│   │   └── SiteHeader.tsx
│   │
│   └── recipes/
│       ├── FavouriteButton.tsx
│       ├── Pagination.tsx
│       ├── RecipeCard.tsx
│       ├── RecipeGrid.tsx
│       ├── SearchBox.tsx
│       └── ServingsCalculator.tsx
│
├── hooks/
│   └── useLocalStorage.ts
│
├── lib/
│   ├── api.ts
│   └── types.ts
│
├── public/
├── package.json
├── tsconfig.json
└── README.md
```

### Folder Responsibilities

- **app/** — Contains application routes, layouts, loading states, and error pages.
- **components/** — Contains reusable interface components.
- **hooks/** — Contains reusable React hooks.
- **lib/** — Contains API functions and TypeScript data types.
- **public/** — Contains static assets.

Route groups such as `(browse)` organize related pages without adding the group name to their URLs.

---

## 5. Application Routes

The application currently implements these routes:

| Route | Page | Description |
|---|---|---|
| `/` | Home | Introduction, food categories, and brand information |
| `/about` | About | Information about Igikoni |
| `/recipes` | Recipes | Browse and search recipes |
| `/recipes?q=pasta` | Search | Search recipes by keyword |
| `/recipes?page=2` | Pagination | Navigate through recipe results |
| `/recipes/[id]` | Recipe details | View a recipe, ingredients, and instructions |
| `/favourites` | Favourites | View and manage saved recipes |

### Dynamic Recipe Routes

The recipe detail route uses a dynamic segment:

```text
app/(browse)/recipes/[id]/page.tsx
```

For example:

```text
/recipes/1
/recipes/2
/recipes/12
```

The recipe ID determines which recipe information is retrieved from the API.

---

## 6. API Integration and Data Layer

Igikoni uses the DummyJSON Recipes API:

https://dummyjson.com/recipes

All API functions are organized in:

```text
lib/api.ts
```

The module imports:

```ts
import "server-only";
```

This ensures that the data-fetching module is restricted to server-side use.

### API Endpoints

| Endpoint | Purpose |
|---|---|
| `/recipes` | Retrieve recipes |
| `/recipes/{id}` | Retrieve one recipe |
| `/recipes/search?q=pasta` | Search recipes |
| `/recipes/tags` | Retrieve available tags |
| `/recipes/tag/{tag}` | Retrieve recipes by tag |
| `/recipes/meal-type/{type}` | Retrieve recipes by meal type |

### Pagination

The application uses:

```ts
export const PAGE_SIZE = 12;
```

Recipe summaries request only the fields required for recipe cards:

```text
name,image,cuisine,difficulty,rating,cookTimeMinutes
```

This avoids retrieving unnecessary detail fields when displaying recipe listings.

### API Functions

The data layer provides:

- `getRecipes()` — Retrieves paginated recipes and supports search.
- `getStaticRecipes()` — Retrieves the first 30 recipes for static generation.
- `getRecipe()` — Retrieves a complete recipe by ID.
- `getTags()` — Retrieves available recipe tags.
- `getByTag()` — Retrieves recipes matching a tag.
- `getByMealType()` — Retrieves recipes matching a meal type.

### Caching

The API module uses Next.js Cache Components:

```ts
"use cache";
cacheLife("hours");
```

This allows reusable API requests to be cached and reduces unnecessary requests to the external API.

---

## 7. TypeScript Data Models

The data types are defined in:

```text
lib/types.ts
```

### RecipeSummary

Represents the information needed to display a recipe in a listing.

```ts
export type RecipeSummary = {
  id: number;
  name: string;
  image: string;
  cuisine: string;
  difficulty: "Easy" | "Medium" | "Hard";
  rating: number;
  cookTimeMinutes: number;
};
```

### Recipe

Extends `RecipeSummary` with detailed recipe information:

```ts
export type Recipe = RecipeSummary & {
  ingredients: string[];
  instructions: string[];
  prepTimeMinutes: number;
  servings: number;
  caloriesPerServing: number;
  tags: string[];
  mealType: string[];
};
```

### Paginated Data

A generic type represents paginated API results:

```ts
export type Paginated<T> = {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
};
```

Using TypeScript makes the API responses easier to work with and helps catch type-related errors during development.

---

## 8. Layouts and Navigation

### Root Layout

File:

```text
app/layout.tsx
```

The root layout provides:

- HTML document structure.
- English document language.
- Geist and Geist Mono fonts using `next/font/google`.
- Global CSS.
- Shared site header.
- Default metadata and title template.

The metadata title template is:

```ts
title: {
  default: "Igikoni | Taste the Difference",
  template: "%s | Igikoni",
}
```

This allows individual pages to define their own titles while keeping consistent site branding.

### Site Header

File:

```text
components/layout/SiteHeader.tsx
```

The header provides navigation to:

- Home
- Recipes
- Our Story
- Favourites

It includes a responsive mobile navigation menu and uses React state to control its open and closed states.

### Browse Layout

File:

```text
app/(browse)/layout.tsx
```

The browse layout provides shared discovery sections for:

- Meal categories.
- Popular recipe tags.
- Navigation back to the homepage.
- Consistent styling for browsing pages.

The implementation uses horizontal and flexible category sections rather than the desktop sidebar described in the original workshop instructions.

---

## 9. Server Components and Client Components

Next.js App Router uses Server Components by default.

Igikoni uses Server Components for pages and data retrieval, while Client Components are used where browser interaction is required.

### Client Components

| Component | Why it uses Client Components |
|---|---|
| `SiteHeader.tsx` | Controls the responsive mobile navigation menu |
| `SearchBox.tsx` | Manages input state and updates the URL using `useRouter()` |
| `Pagination.tsx` | Uses router navigation and search parameters to change pages |
| `FavouriteButton.tsx` | Toggles saved recipes using browser storage |
| `favourites/page.tsx` | Reads browser storage and fetches saved recipe details |
| `useLocalStorage.ts` | Uses React effects and browser localStorage |

These components use:

```ts
"use client";
```

### Server Components

Pages such as the homepage, recipe listing, recipe detail, and browse layout use server-side rendering and data retrieval.

This keeps most of the application on the server and limits client-side JavaScript to interactive features.

---

## 10. Search and Pagination

### Search

The search interface is implemented in:

```text
components/recipes/SearchBox.tsx
```

It uses:

- React `useState` to manage the search input.
- Next.js `useRouter` to update the URL.
- URL query parameters to share search results.

Example:

```text
/recipes?q=pasta
```

The recipe page reads `searchParams` and passes the search term to `getRecipes()`.

### Pagination

File:

```text
components/recipes/Pagination.tsx
```

Pagination supports:

- Previous and Next navigation.
- Numbered pages.
- Disabled navigation at the beginning and end.
- Preserving existing search parameters.

The current implementation uses client-side router navigation with buttons rather than the workshop's recommended JavaScript-free `<Link>` pagination.

---

## 11. Recipe Details and Metadata

File:

```text
app/(browse)/recipes/[id]/page.tsx
```

The detail page retrieves a complete recipe and displays:

- Recipe image and title.
- Cuisine and difficulty.
- Rating.
- Preparation and cooking time.
- Servings.
- Ingredients.
- Numbered cooking instructions.
- Recipe tags.

### Static Generation

The page uses:

```ts
export async function generateStaticParams() {
  const recipes = await getStaticRecipes();

  return recipes.map((recipe) => ({
    id: String(recipe.id),
  }));
}
```

This generates parameters for the first 30 recipes during the build.

### Dynamic Metadata

The page uses `generateMetadata()` to create recipe-specific metadata.

The description follows this pattern:

```text
A {difficulty} {cuisine} recipe ready in X minutes.
```

Open Graph metadata includes the recipe title, description, and image.

### Missing Recipes

If a recipe cannot be found, the page calls:

```ts
notFound();
```

This displays the recipe-specific 404 page.

---

## 12. Favourites and Browser Storage

Igikoni allows users to save recipes they want to revisit.

The feature uses three main files:

```text
hooks/useLocalStorage.ts
components/recipes/FavouriteButton.tsx
app/(browse)/favourites/page.tsx
```

### How It Works

1. The user clicks the heart button on a recipe card or detail page.
2. The recipe ID is added to or removed from the favourites array.
3. The custom `useLocalStorage` hook saves the array in browser storage.
4. The Favourites page reads the saved IDs.
5. It retrieves the corresponding recipe information from DummyJSON.
6. The user can view or remove saved recipes.

The storage key is:

```text
igikoni-favourites
```

The stored information is an array of recipe IDs.

### Persistence

Favourites remain saved after refreshing or reopening the same browser, provided its local storage is not cleared.

Because the feature uses browser localStorage, favourites are not automatically synchronized between different browsers or devices.

---

## 13. Loading, Errors, and Not Found Pages

The application provides dedicated feedback for different situations.

| File | Purpose |
|---|---|
| `app/(browse)/recipes/loading.tsx` | Displays a loading skeleton for recipe listings |
| `app/(browse)/recipes/error.tsx` | Handles recipe listing errors and provides a retry action |
| `app/(browse)/recipes/[id]/not-found.tsx` | Displays a message when a recipe does not exist |
| `app/not-found.tsx` | Handles unknown application URLs |

The error boundary uses the `reset()` function to allow users to retry a failed rendering operation.

---

## 14. Production Build

The production build is created with:

```bash
npm run build
```

The production server can be started with:

```bash
npm run dev
```

### Latest Successful Build Output

The latest successful build produced the following routes:

| Route | Rendering | Description |
|---|---|---|
| `/` | Static (○) | Homepage |
| `/_not-found` | Static (○) | Not-found route |
| `/about` | Static (○) | About page |
| `/favourites` | Static (○) | Favourites page shell |
| `/recipes` | Partial Prerender (◐) | Recipe listing with search parameters |
| `/recipes/[id]` | Partial Prerender (◐) | Recipe detail route with generated parameters |

The recipe detail route generated the first 30 recipe paths during the build.

### Understanding the Build Symbols

| Symbol | Meaning |
|---|---|
| ○ | Static content generated during the build |
| ◐ | Partial Prerendering: static HTML with dynamic server-streamed content |

The recipe listing uses `searchParams`, which makes its content dependent on the requested URL. Partial Prerendering allows Next.js to prepare a static shell while handling dynamic content separately.

The Favourites page has a statically generated page shell, but its saved recipes are read and loaded in the browser.

---

## 15. Testing Checklist

The following checklist can be used to evaluate the workshop implementation.

### Implemented and build-verified

- [x] Next.js App Router project created.
- [x] Root layout and browse route group created.
- [x] Homepage and About page created.
- [x] Recipe listing and search implemented.
- [x] Dynamic recipe detail pages implemented.
- [x] First 30 recipe paths generated at build time.
- [x] Recipe-specific metadata and Open Graph information implemented.
- [x] Loading skeleton implemented.
- [x] Error boundary with retry implemented.
- [x] Recipe-specific and root 404 pages implemented.
- [x] Favourite functionality implemented using localStorage.
- [x] Favourites page implemented.
- [x] Successful production build.

### Remaining workshop checks and improvements

- [ ] Add a shared SiteFooter to the root layout.
- [ ] Add the Top Rated section to the homepage.
- [ ] Implement tag pages.
- [ ] Implement meal-type pages.
- [ ] Add the workshop's desktop sidebar or document the alternative discovery layout.
- [ ] Connect ServingsCalculator to the recipe detail page.
- [ ] Consider converting pagination to `<Link>` elements.
- [ ] Test error recovery and loading states under slow network conditions.
- [ ] Test layouts at 360px and 1280px.
- [ ] Test keyboard navigation and visible focus states.
- [ ] Test the application with JavaScript disabled.

---

## 16. Stretch Goals

These are additional features that can be implemented to extend the project:

- Generate a sitemap using `app/sitemap.ts`.
- Create dynamic Open Graph images using `opengraph-image.tsx`.
- Add a random recipe API route for a "Surprise Me" feature.
- Add similar recipes using React Suspense and streaming.

These features are not included in the current implementation.

---

## 17. Design Direction

Igikoni uses a warm, food-inspired visual identity designed to make recipe discovery welcoming and enjoyable.

### Main Colours

| Colour | Hex | Usage |
|---|---|---|
| Warm Cream | `#FFF8ED` | Main page background |
| Tomato Orange | `#E85D3F` | Primary actions and highlights |
| Fresh Green | `#78A66A` | Food-inspired accents |
| Dark Brown | `#392923` | Main text |
| Soft Brown | `#82736C` | Secondary text |
| Mango Yellow | `#FFBE45` | Decorative highlights |

The interface uses responsive layouts, rounded cards, food photography, and Lucide icons.

---

## 18. Resources

- [DummyJSON Recipes API](https://dummyjson.com/recipes)
- [Next.js Documentation](https://nextjs.org/docs)
- [Next.js App Router](https://nextjs.org/docs/app)
- [Next.js Data Fetching](https://nextjs.org/docs/app/getting-started/fetching-data)
- [Next.js generateStaticParams](https://nextjs.org/docs/app/api-reference/functions/generate-static-params)
- [Next.js generateMetadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Vercel Deployment](https://vercel.com/docs)

---

## 19. Conclusion

Igikoni demonstrates the use of Next.js 16 App Router concepts to build a multi-page recipe discovery platform.

The project combines server-side data fetching, dynamic routing, metadata generation, caching, responsive layouts, and client-side interactivity.

It also demonstrates how a small number of Client Components can provide interactive features while keeping the majority of the application server-rendered.

The project is being developed as part of the Advanced Frontend Web Development Week 12 workshop.
