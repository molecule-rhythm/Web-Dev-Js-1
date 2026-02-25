import React from 'react';

const FeaturedRecipes = ({ recipes, onRecipeClick }) => {
  return (
    <section className="featured-recipes">
      <div className="container">
        <h2 className="section-title">Featured Recipes</h2>
        <div className="recipe-grid">
          {recipes.map(recipe => (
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
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedRecipes;