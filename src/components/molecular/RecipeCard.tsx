import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Tag, Heart } from 'lucide-react';
import type { Recipe } from '../../types/recipe';
import { favoritesService } from '../../services/favorites';
import './RecipeCard.css';

interface RecipeCardProps {
    recipe: Recipe;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
    const [isFav, setIsFav] = React.useState(favoritesService.isFavorite(recipe.idMeal));

    const toggleFavorite = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (isFav) {
            favoritesService.removeFavorite(recipe.idMeal);
        } else {
            favoritesService.addFavorite(recipe);
        }
        setIsFav(!isFav);
    };

    return (
        <div className="recipe-card">
            <div className="recipe-card__image-container">
                <img src={recipe.strMealThumb} alt={recipe.strMeal} className="recipe-card__image" loading="lazy" />
                <button
                    className={`recipe-card__favorite ${isFav ? 'recipe-card__favorite--active' : ''}`}
                    onClick={toggleFavorite}
                    aria-label="Toggle Favorite"
                >
                    <Heart size={20} fill={isFav ? 'currentColor' : 'none'} />
                </button>
                {recipe.strCategory && (
                    <span className="recipe-card__category">{recipe.strCategory}</span>
                )}
            </div>
            <div className="recipe-card__content">
                <h3 className="recipe-card__title">{recipe.strMeal}</h3>
                <div className="recipe-card__meta">
                    <div className="recipe-card__meta-item">
                        <MapPin size={16} />
                        <span>{recipe.strArea || 'Unknown'}</span>
                    </div>
                    <div className="recipe-card__meta-item">
                        <Tag size={16} />
                        <span>{recipe.strCategory || 'General'}</span>
                    </div>
                </div>
                <Link to={`/recipe/${recipe.idMeal}`} className="recipe-card__link">
                    View Recipe
                </Link>
            </div>
        </div>
    );
};

export default RecipeCard;
