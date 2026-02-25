import React, { useState } from 'react';

const Header = ({ onRandomRecipe }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    // In a real app, this would trigger search functionality
    console.log('Searching for:', searchTerm);
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <h1>Food Blog</h1>
          </div>
          <nav className="nav-menu">
            <ul>
              <li><a href="#home" className="nav-link active">Home</a></li>
              <li><a href="#recipes" className="nav-link">Recipes</a></li>
              <li><a href="#about" className="nav-link">About</a></li>
              <li><a href="#contact" className="nav-link">Contact</a></li>
            </ul>
          </nav>
          <div className="header-actions">
            <form className="search-form" onSubmit={handleSearch}>
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search recipes..." 
                className="search-input"
              />
              <button type="submit" className="search-btn">Search</button>
            </form>
            <button className="btn btn-secondary" onClick={onRandomRecipe}>
              Random Recipe
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;