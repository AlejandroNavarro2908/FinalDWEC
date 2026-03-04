# 🍽️ Recipe Finder App - Project Guide

A high-performance, responsive **Single Page Application (SPA)** built with **React** and **TypeScript** to discover and explore recipes from around the world.

---

## 🏗️ Architecture & "The Why"

### 1. Atomic Design
The UI is organized using the **Atomic Design** methodology. This approach was chosen to ensure:
- **Reusability**: Small building blocks (atoms) are reused across the entire app.
- **Scalability**: New features can be added without bloating existing components.
- **Maintainability**: Clear separation between primitive elements and complex sections.

### 2. TypeScript
TypeScript is used to provide **type safety**. This prevents runtime errors by ensuring that data structures (like recipes from the API) strictly match the component requirements.

### 3. Service Pattern
All data fetching logic is encapsulated in `src/services/`. This keeps the UI components clean and focused only on rendering, while the logic for API communication and LocalStorage management is centralized.

---

## 📁 Project Structure: A Step-by-Step Breakdown

### 1. The Entry Point (`src/`)
- `main.tsx`: The application's entry point that mounts the React app.
- `App.tsx`: Manages the global routing using `react-router-dom`. It maps URLs to specific page components.

### 2. UI Components (`src/components/`)
- **Atomic**: Primitive building blocks.
  - `Button`: A consistent, reusable button component.
  - `Input`: Base text field for user interaction.
  - `Loader`: Visual feedback during data fetching.
- **Molecular**: Simple combinations of atoms.
  - `SearchBar`: Combines an input with search execution logic.
  - `RecipeCard`: Displays a summary of a single recipe.
  - `FilterSelect`: Dropdown for cuisine/category filtering.
- **Organism**: Complex UI sections.
  - `RecipeGrid`: Handles the layout and display of multiple recipe cards.
  - `RecipeDetail`: A comprehensive view of a recipe's ingredients and instructions.

### 3. The Framework (`src/layout/`)
Includes persistent elements like the `Navbar` and `Footer`, managed by `MainLayout` to ensure a consistent look and feel across all pages.

### 4. Pages & Routing (`src/routes/`)
Each file represents a complete "View":
- `HomePage`: The landing page with global search and featured items.
- `RecipesPage`: The main discovery hub with filtering capabilities.
- `FavoritesPage`: Displays recipes saved by the user via LocalStorage.
- `NotFoundPage`: A custom 404 page for handling invalid URLs.

### 5. Data & Persistence (`src/services/`)
- `api.ts`: Centralized fetch calls to **TheMealDB**.
- `favorites.ts`: Logic for saving/removing favorites with browser persistence.

---

## 🔄 Component Relationships
The app follows a **unidirectional data flow**:
1. A **Page** (e.g., `RecipesPage`) fetches data via a **Service** (`api.ts`).
2. Data is stored in the component's **State** (`useState`).
3. Data is passed down as **Props** to **Organisms** (`RecipeGrid`).
4. Organisms distribute data to **Molecules** (`RecipeCard`).
5. Molecules use **Atoms** (`Button`) for user actions.

---

## 🚀 Installation & Local Development
1. Install dependencies: `npm install`
2. Run in development: `npm run dev`
3. Build for production: `npm run build`

---

## 🌐 Live Application
[View the Live Demo on Vercel](https://recipe-finder-app-ebon.vercel.app)
