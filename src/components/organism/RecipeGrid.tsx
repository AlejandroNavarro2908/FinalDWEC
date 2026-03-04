import React from 'react';
import RecipeCard from '../molecular/RecipeCard';
import type { Recipe } from '../../types/recipe';
import './RecipeGrid.css';

interface RecipeGridProps {
    recipes: Recipe[];
}

const RecipeGrid: React.FC<RecipeGridProps> = ({ recipes }) => {
    if (recipes.length === 0) {
        return (
            <div className="recipe-grid__empty">
                <p>No recipes found. Try searching for something else!</p>
            </div>
        );
    }

    return (
        <div className="recipe-grid">
            {recipes.map((recipe) => (
                <RecipeCard key={recipe.idMeal} recipe={recipe} />
            ))}
        </div>
    );
};

export default RecipeGrid;
