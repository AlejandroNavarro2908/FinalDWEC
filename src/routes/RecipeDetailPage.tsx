import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../services/api';
import type { Recipe } from '../types/recipe';
import RecipeDetail from '../components/organism/RecipeDetail';
import Loader from '../components/atomic/Loader';
import Button from '../components/atomic/Button';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const RecipeDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [recipe, setRecipe] = useState<Recipe | null>(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchRecipe = async () => {
            if (!id) return;
            setLoading(true);
            try {
                const result = await api.getRecipeById(id);
                setRecipe(result);
            } catch (error) {
                console.error('Error fetching recipe detail:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchRecipe();
    }, [id]);

    if (loading) return <Loader />;

    if (!recipe) {
        return (
            <div style={{ textAlign: 'center', padding: '4rem' }}>
                <h2>Recipe not found</h2>
                <Button onClick={() => navigate(-1)} style={{ marginTop: '1rem' }}>Go Back</Button>
            </div>
        );
    }

    return (
        <div className="recipe-detail-page">
            <Button
                variant="text"
                onClick={() => navigate(-1)}
                style={{ marginBottom: '1.5rem', paddingLeft: 0 }}
            >
                <ArrowLeft size={20} /> Back to results
            </Button>
            <RecipeDetail recipe={recipe} />
        </div>
    );
};

export default RecipeDetailPage;
