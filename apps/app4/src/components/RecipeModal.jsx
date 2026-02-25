import React from 'react';

const RecipeModal = ({ recipe, onClose }) => {
  if (!recipe) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ×
        </button>
        <div className="modal-header">
          <img src={recipe.image} alt={recipe.title} className="modal-image" />
          <div className="modal-title-section">
            <h2 className="modal-title">{recipe.title}</h2>
            <div className="modal-meta">
              <span className={`difficulty ${recipe.difficulty}`}>
                {recipe.difficulty}
              </span>
              <span className="time">{recipe.time} min</span>
              <span className="category">
                {recipe.category.charAt(0).toUpperCase() + recipe.category.slice(1)}
              </span>
            </div>
          </div>
        </div>
        <div className="modal-body">
          <div className="modal-description">
            <h3>Description</h3>
            <p>{recipe.description}</p>
          </div>
          
          <div className="modal-ingredients">
            <h3>Ingredients</h3>
            <ul>
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>
              ))}
            </ul>
          </div>
          
          <div className="modal-instructions">
            <h3>Instructions</h3>
            <ol>
              {recipe.instructions.map((instruction, index) => (
                <li key={index}>{instruction}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeModal;