import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import type { Recipe } from '../types/recipe';
import SearchBar from '../components/molecular/SearchBar';
import RecipeGrid from '../components/organism/RecipeGrid';
import Loader from '../components/atomic/Loader';
import Button from '../components/atomic/Button';
import './HomePage.css';

const HomePage: React.FC = () => {
    const [featuredRecipes, setFeaturedRecipes] = useState<Recipe[]>([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchFeatured = async () => {
            try {
                // Fetch a few random recipes for the homepage
                const recipes = await Promise.all([
                    api.getRandomRecipe(),
                    api.getRandomRecipe(),
                    api.getRandomRecipe(),
                    api.getRandomRecipe()
                ]);
                setFeaturedRecipes(recipes);
            } catch (error) {
                console.error('Error fetching featured recipes:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchFeatured();
    }, []);

    const handleSearch = (term: string) => {
        navigate(`/recipes?search=${term}`);
    };

    return (
        <div className="home-page">
            <section className="home-page__hero">
                <div className="home-page__hero-content">
                    <h1 className="home-page__hero-title">Find the Perfect Recipe</h1>
                    <p className="home-page__hero-subtitle">
                        Search over 10,000 recipes from around the world.
                    </p>
                    <SearchBar onSearch={handleSearch} />
                </div>
            </section>

            <section className="home-page__featured">
                <div className="home-page__section-header">
                    <h2 className="home-page__section-title">Featured Recipes</h2>
                    <Button variant="outline" onClick={() => navigate('/recipes')}>View All</Button>
                </div>
                {loading ? <Loader /> : <RecipeGrid recipes={featuredRecipes} />}
            </section>

            <section className="home-page__categories-preview">
                <h2 className="home-page__section-title">Popular Categories</h2>
                <div className="home-page__categories-grid">
                    {['Beef', 'Chicken', 'Dessert', 'Seafood'].map((cat) => (
                        <div
                            key={cat}
                            className="home-page__category-card"
                            onClick={() => navigate(`/categories?category=${cat}`)}
                        >
                            <h3>{cat}</h3>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default HomePage;
