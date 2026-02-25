import React from 'react';

const RecipeList = ({ recipes, filters, onFilterChange, onRecipeClick }) => {
  return (
    <section id="recipes" className="recipe-list">
      <div className="container">
        <h2 className="section-title">All Recipes</h2>
        <div className="filter-controls">
          <div className="filter-group">
            <label htmlFor="categoryFilter">Category:</label>
            <select 
              id="categoryFilter"
              value={filters.category}
              onChange={(e) => onFilterChange('category', e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="breakfast">Breakfast</option>
              <option value="lunch">Lunch</option>
              <option value="dinner">Dinner</option>
              <option value="dessert">Dessert</option>
            </select>
          </div>
          <div className="filter-group">
            <label htmlFor="difficultyFilter">Difficulty:</label>
            <select 
              id="difficultyFilter"
              value={filters.difficulty}
              onChange={(e) => onFilterChange('difficulty', e.target.value)}
            >
              <option value="all">All Levels</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
          <div className="filter-group">
            <label htmlFor="timeFilter">Max Time:</label>
            <select 
              id="timeFilter"
              value={filters.maxTime}
              onChange={(e) => onFilterChange('maxTime', e.target.value)}
            >
              <option value="all">No Limit</option>
              <option value="30">Under 30 min</option>
              <option value="60">Under 1 hour</option>
              <option value="120">Under 2 hours</option>
            </select>
          </div>
          <div className="filter-group">
            <label htmlFor="searchFilter">Search:</label>
            <input 
              type="text"
              id="searchFilter"
              value={filters.search}
              onChange={(e) => onFilterChange('search', e.target.value)}
              placeholder="Search recipes..."
            />
          </div>
        </div>
        <div className="recipe-grid">
          {recipes.length > 0 ? (
            recipes.map(recipe => (
              <div 
                key={recipe.id} 
                className="recipe-card"
                onClick={() => onRecipeClick(recipe)}
              >
                <div className="recipe-image">
                  <img src={recipe.image} alt={recipe.title} />
                  <div className="recipe-overlay">
                    <span className="view-recipe">View Recipe</span>
                  </div>
                </div>
                <div className="recipe-content">
                  <div className="recipe-header">
                    <h3 className="recipe-title">{recipe.title}</h3>
                    <div className="recipe-meta">
                      <span className={`difficulty ${recipe.difficulty}`}>
                        {recipe.difficulty}
                      </span>
                      <span className="time">{recipe.time} min</span>
                    </div>
                  </div>
                  <p className="recipe-description">{recipe.description}</p>
                  <div className="recipe-category">
                    {recipe.category.charAt(0).toUpperCase() + recipe.category.slice(1)}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="no-recipes">
              <p>No recipes found. Try adjusting your filters.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default RecipeList;