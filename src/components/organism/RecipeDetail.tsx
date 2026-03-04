import React from 'react';
import { Clock, Globe, ExternalLink, Play } from 'lucide-react';
import type { Recipe } from '../../types/recipe';
import Button from '../atomic/Button';
import './RecipeDetail.css';

interface RecipeDetailProps {
    recipe: Recipe;
}

const RecipeDetail: React.FC<RecipeDetailProps> = ({ recipe }) => {
    // Extract ingredients and measures
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
        const ingredient = recipe[`strIngredient${i}` as keyof Recipe];
        const measure = recipe[`strMeasure${i}` as keyof Recipe];

        if (ingredient && typeof ingredient === 'string' && ingredient.trim()) {
            ingredients.push({
                name: ingredient,
                measure: measure && typeof measure === 'string' ? measure : ''
            });
        }
    }

    const instructions = recipe.strInstructions.split(/\r?\n/).filter(step => step.trim().length > 0);

    return (
        <div className="recipe-detail">
            <header className="recipe-detail__header">
                <div className="recipe-detail__hero">
                    <img src={recipe.strMealThumb} alt={recipe.strMeal} className="recipe-detail__image" />
                    <div className="recipe-detail__overlay">
                        <h1 className="recipe-detail__title">{recipe.strMeal}</h1>
                        <div className="recipe-detail__tags">
                            <span className="recipe-detail__tag">{recipe.strCategory}</span>
                            <span className="recipe-detail__tag">{recipe.strArea}</span>
                        </div>
                    </div>
                </div>
            </header>

            <div className="recipe-detail__content">
                <section className="recipe-detail__section recipe-detail__section--info">
                    <div className="recipe-detail__meta-grid">
                        <div className="recipe-detail__meta-box">
                            <Clock className="recipe-detail__meta-icon" />
                            <div>
                                <span className="recipe-detail__meta-label">Category</span>
                                <span className="recipe-detail__meta-value">{recipe.strCategory}</span>
                            </div>
                        </div>
                        <div className="recipe-detail__meta-box">
                            <Globe className="recipe-detail__meta-icon" />
                            <div>
                                <span className="recipe-detail__meta-label">Origin</span>
                                <span className="recipe-detail__meta-value">{recipe.strArea}</span>
                            </div>
                        </div>
                    </div>

                    <div className="recipe-detail__actions">
                        {recipe.strYoutube && (
                            <Button
                                variant="primary"
                                onClick={() => window.open(recipe.strYoutube, '_blank')}
                                className="recipe-detail__btn"
                            >
                                <Play size={18} /> Watch Video
                            </Button>
                        )}
                        {recipe.strSource && (
                            <Button
                                variant="outline"
                                onClick={() => window.open(recipe.strSource!, '_blank')}
                                className="recipe-detail__btn"
                            >
                                <ExternalLink size={18} /> Source
                            </Button>
                        )}
                    </div>
                </section>

                <div className="recipe-detail__grid">
                    <section className="recipe-detail__section">
                        <h2 className="recipe-detail__section-title">Ingredients</h2>
                        <ul className="recipe-detail__ingredients">
                            {ingredients.map((item, index) => (
                                <li key={index} className="recipe-detail__ingredient-item">
                                    <span className="recipe-detail__ingredient-measure">{item.measure}</span>
                                    <span className="recipe-detail__ingredient-name">{item.name}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    <section className="recipe-detail__section">
                        <h2 className="recipe-detail__section-title">Instructions</h2>
                        <div className="recipe-detail__instructions">
                            {instructions.map((step, index) => (
                                <div key={index} className="recipe-detail__instruction-step">
                                    <span className="recipe-detail__step-number">{index + 1}</span>
                                    <p className="recipe-detail__step-text">{step}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default RecipeDetail;
