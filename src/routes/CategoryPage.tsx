import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import type { Recipe, Category } from '../types/recipe';
import RecipeGrid from '../components/organism/RecipeGrid';
import Loader from '../components/atomic/Loader';
import './CategoryPage.css';

const CategoryPage: React.FC = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [categories, setCategories] = useState<Category[]>([]);
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [loading, setLoading] = useState(true);
    const [recipesLoading, setRecipesLoading] = useState(false);

    const currentCategory = searchParams.get('category') || '';

    useEffect(() => {
        const fetchCategories = async () => {
            setLoading(true);
            try {
                const result = await api.getCategories();
                setCategories(result);
            } catch (error) {
                console.error('Error fetching categories:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchCategories();
    }, []);

    useEffect(() => {
        const fetchRecipesByCategory = async () => {
            if (!currentCategory) return;
            setRecipesLoading(true);
            try {
                const result = await api.filterByCategory(currentCategory);
                setRecipes(result);
            } catch (error) {
                console.error('Error fetching recipes by category:', error);
            } finally {
                setRecipesLoading(false);
            }
        };

        fetchRecipesByCategory();
    }, [currentCategory]);

    const handleCategoryClick = (categoryName: string) => {
        setSearchParams({ category: categoryName });
    };

    if (loading) return <Loader />;

    return (
        <div className="category-page">
            <h1 className="category-page__title">Explore by Category</h1>

            <div className="category-page__list">
                {categories.map((cat) => (
                    <div
                        key={cat.idCategory}
                        className={`category-page__item ${currentCategory === cat.strCategory ? 'category-page__item--active' : ''}`}
                        onClick={() => handleCategoryClick(cat.strCategory)}
                    >
                        <img src={cat.strCategoryThumb} alt={cat.strCategory} className="category-page__item-img" />
                        <span className="category-page__item-name">{cat.strCategory}</span>
                    </div>
                ))}
            </div>

            <section className="category-page__results">
                {currentCategory && (
                    <h2 className="category-page__results-title">{currentCategory} Recipes</h2>
                )}
                {recipesLoading ? <Loader /> : <RecipeGrid recipes={recipes} />}
            </section>
        </div>
    );
};

export default CategoryPage;
