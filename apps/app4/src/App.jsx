import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedRecipes from './components/FeaturedRecipes';
import Categories from './components/Categories';
import RecipeList from './components/RecipeList';
import RecipeModal from './components/RecipeModal';
import { sampleRecipes } from './Constants/constants';
import './styles/main.css';

function App() {
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [filters, setFilters] = useState({
    category: 'all',
    difficulty: 'all',
    maxTime: 'all',
    search: ''
  });



  useEffect(() => {
    setRecipes(sampleRecipes);
  }, []);

  const filteredRecipes = recipes.filter(recipe => {
    const matchesCategory = filters.category === 'all' || recipe.category === filters.category;
    const matchesDifficulty = filters.difficulty === 'all' || recipe.difficulty === filters.difficulty;
    const matchesTime = filters.maxTime === 'all' || recipe.time <= parseInt(filters.maxTime);
    const matchesSearch = recipe.title.toLowerCase().includes(filters.search.toLowerCase()) ||
                         recipe.description.toLowerCase().includes(filters.search.toLowerCase());

    return matchesCategory && matchesDifficulty && matchesTime && matchesSearch;
  });

  const featuredRecipes = recipes.filter(recipe => recipe.difficulty === 'easy').slice(0, 3);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleRecipeClick = (recipe) => {
    setSelectedRecipe(recipe);
  };

  const closeModal = () => {
    setSelectedRecipe(null);
  };

  const getRandomRecipe = () => {
    const randomIndex = Math.floor(Math.random() * recipes.length);
    setSelectedRecipe(recipes[randomIndex]);
  };

  return (
    <div className="app">
      <Header onRandomRecipe={getRandomRecipe} />
      <main>
        <Hero onExplore={() => document.getElementById('recipes').scrollIntoView({ behavior: 'smooth' })} />
        <FeaturedRecipes recipes={featuredRecipes} onRecipeClick={handleRecipeClick} />
        <Categories onCategorySelect={(category) => handleFilterChange('category', category)} />
        <RecipeList 
          recipes={filteredRecipes} 
          filters={filters}
          onFilterChange={handleFilterChange}
          onRecipeClick={handleRecipeClick}
        />
      </main>
      {selectedRecipe && (
        <RecipeModal recipe={selectedRecipe} onClose={closeModal} />
      )}
    </div>
  );
}

export default App;