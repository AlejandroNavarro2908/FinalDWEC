import type { Recipe } from '../types/recipe';

const FAVORITES_KEY = 'recipe_finder_favorites';

export const favoritesService = {
    getFavorites: (): Recipe[] => {
        const stored = localStorage.getItem(FAVORITES_KEY);
        return stored ? JSON.parse(stored) : [];
    },

    addFavorite: (recipe: Recipe): void => {
        const favorites = favoritesService.getFavorites();
        if (!favorites.find((r) => r.idMeal === recipe.idMeal)) {
            favorites.push(recipe);
            localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
        }
    },

    removeFavorite: (id: string): void => {
        const favorites = favoritesService.getFavorites();
        const updated = favorites.filter((r) => r.idMeal !== id);
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
    },

    isFavorite: (id: string): boolean => {
        const favorites = favoritesService.getFavorites();
        return !!favorites.find((r) => r.idMeal === id);
    }
};
