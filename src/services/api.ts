import type { Recipe, Category, Area, Ingredient } from '../types/recipe';

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

export const api = {
    // Search recipes by name
    searchRecipesByName: async (name: string): Promise<Recipe[]> => {
        const response = await fetch(`${BASE_URL}/search.php?s=${name}`);
        const data = await response.json();
        return data.meals || [];
    },

    // Search recipes by ingredient
    filterByIngredient: async (ingredient: string): Promise<Recipe[]> => {
        const response = await fetch(`${BASE_URL}/filter.php?i=${ingredient}`);
        const data = await response.json();
        return data.meals || [];
    },

    // Get recipe by ID
    getRecipeById: async (id: string): Promise<Recipe | null> => {
        const response = await fetch(`${BASE_URL}/lookup.php?i=${id}`);
        const data = await response.json();
        return data.meals ? data.meals[0] : null;
    },

    // List all categories
    getCategories: async (): Promise<Category[]> => {
        const response = await fetch(`${BASE_URL}/categories.php`);
        const data = await response.json();
        return data.categories || [];
    },

    // Filter by category
    filterByCategory: async (category: string): Promise<Recipe[]> => {
        const response = await fetch(`${BASE_URL}/filter.php?c=${category}`);
        const data = await response.json();
        return data.meals || [];
    },

    // Filter by area (country)
    filterByArea: async (area: string): Promise<Recipe[]> => {
        const response = await fetch(`${BASE_URL}/filter.php?a=${area}`);
        const data = await response.json();
        return data.meals || [];
    },

    // List all areas
    getAreas: async (): Promise<Area[]> => {
        const response = await fetch(`${BASE_URL}/list.php?a=list`);
        const data = await response.json();
        return data.meals || [];
    },

    // List all ingredients
    getIngredients: async (): Promise<Ingredient[]> => {
        const response = await fetch(`${BASE_URL}/list.php?i=list`);
        const data = await response.json();
        return data.meals || [];
    },

    // Random recipe
    getRandomRecipe: async (): Promise<Recipe> => {
        const response = await fetch(`${BASE_URL}/random.php`);
        const data = await response.json();
        return data.meals[0];
    }
};
