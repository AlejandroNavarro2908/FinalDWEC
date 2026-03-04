import React, { useState } from 'react';
import { favoritesService } from '../services/favorites';
import type { Recipe } from '../types/recipe';
import RecipeGrid from '../components/organism/RecipeGrid';
import { Heart } from 'lucide-react';
import './FavoritesPage.css';

const FavoritesPage: React.FC = () => {
    const [favorites] = useState<Recipe[]>(() => favoritesService.getFavorites());

    return (
        <div className="favorites-page">
            <header className="favorites-page__header">
                <Heart className="favorites-page__icon" size={48} />
                <h1 className="favorites-page__title">Your Favorite Recipes</h1>
                <p className="favorites-page__subtitle">
                    {favorites.length} {favorites.length === 1 ? 'recipe' : 'recipes'} saved
                </p>
            </header>

            {favorites.length > 0 ? (
                <RecipeGrid recipes={favorites} />
            ) : (
                <div className="favorites-page__empty">
                    <p>You haven't saved any recipes yet. Start exploring!</p>
                </div>
            )}
        </div>
    );
};

export default FavoritesPage;
