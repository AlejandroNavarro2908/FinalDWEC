import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import type { Recipe } from '../types/recipe';
import SearchBar from '../components/molecular/SearchBar';
import RecipeGrid from '../components/organism/RecipeGrid';
import Loader from '../components/atomic/Loader';
import FilterSelect from '../components/molecular/FilterSelect';
import './RecipesPage.css';

const RecipesPage: React.FC = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [loading, setLoading] = useState(true);
    const [areas, setAreas] = useState<{ label: string, value: string }[]>([]);

    const searchTerm = searchParams.get('search') || '';
    const ingredientTerm = searchParams.get('ingredient') || '';
    const areaFilter = searchParams.get('area') || '';

    useEffect(() => {
        const fetchInitialData = async () => {
            try {
                const areaList = await api.getAreas();
                setAreas(areaList.map(a => ({ label: a.strArea, value: a.strArea })));
            } catch (error) {
                console.error('Error fetching areas:', error);
            }
        };
        fetchInitialData();
    }, []);

    useEffect(() => {
        const fetchRecipes = async () => {
            setLoading(true);
            try {
                let result: Recipe[] = [];
                if (searchTerm) {
                    result = await api.searchRecipesByName(searchTerm);
                } else if (ingredientTerm) {
                    result = await api.filterByIngredient(ingredientTerm);
                } else if (areaFilter) {
                    result = await api.filterByArea(areaFilter);
                } else {
                    // Default to some random/initial recipes if no search
                    result = await api.searchRecipesByName('a');
                }
                setRecipes(result);
            } catch (error) {
                console.error('Error fetching recipes:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchRecipes();
    }, [searchTerm, ingredientTerm, areaFilter]);

    const handleSearch = (term: string) => {
        setSearchParams({ search: term });
    };

    const handleAreaChange = (area: string) => {
        if (area) {
            setSearchParams({ area });
        } else {
            setSearchParams({});
        }
    };

    return (
        <div className="recipes-page">
            <header className="recipes-page__header">
                <h1 className="recipes-page__title">
                    {searchTerm ? `Search results for "${searchTerm}"` :
                        ingredientTerm ? `Recipes with "${ingredientTerm}"` :
                            areaFilter ? `${areaFilter} Cuisine` : 'Explore Recipes'}
                </h1>
                <div className="recipes-page__controls">
                    <SearchBar onSearch={handleSearch} initialValue={searchTerm} />
                    <FilterSelect
                        label="Cuisine"
                        options={areas}
                        value={areaFilter}
                        onChange={handleAreaChange}
                    />
                </div>
            </header>

            {loading ? <Loader /> : <RecipeGrid recipes={recipes} />}
        </div>
    );
};

export default RecipesPage;
