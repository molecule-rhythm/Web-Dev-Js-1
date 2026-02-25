import React from 'react';

const Hero = ({ onExplore }) => {
  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">Discover Delicious Recipes</h1>
          <p className="hero-subtitle">Explore our collection of mouth-watering dishes from around the world</p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={onExplore}>
              Explore Recipes
            </button>
            <button className="btn btn-secondary">Browse Categories</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;