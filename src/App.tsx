import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import HomePage from './routes/HomePage';
import RecipesPage from './routes/RecipesPage';
import CategoryPage from './routes/CategoryPage';
import RecipeDetailPage from './routes/RecipeDetailPage';
import FavoritesPage from './routes/FavoritesPage';
import NotFoundPage from './routes/NotFoundPage';



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="recipes" element={<RecipesPage />} />
          <Route path="categories" element={<CategoryPage />} />
          <Route path="recipe/:id" element={<RecipeDetailPage />} />
          <Route path="favorites" element={<FavoritesPage />} />

          {/* 404 route */}
          <Route path="*" element={<NotFoundPage />} />

        </Route>
      </Routes>
    </Router>
  );
}

export default App;
