import React from 'react';

const Categories = ({ onCategorySelect }) => {
  const categories = [
    { id: 'breakfast', name: 'Breakfast', description: 'Start your day right', color: '#FF6B6B' },
    { id: 'lunch', name: 'Lunch', description: 'Midday delights', color: '#4ECDC4' },
    { id: 'dinner', name: 'Dinner', description: 'Evening feasts', color: '#45B7D1' },
    { id: 'dessert', name: 'Dessert', description: 'Sweet endings', color: '#96CEB4' }
  ];

  return (
    <section className="categories">
      <div className="container">
        <h2 className="section-title">Recipe Categories</h2>
        <div className="category-grid">
          {categories.map(category => (
            <div 
              key={category.id} 
              className="category-card"
              onClick={() => onCategorySelect(category.id)}
              style={{ borderColor: category.color }}
            >
              <div className="category-icon">
                <div className="icon-circle" style={{ backgroundColor: category.color }}>
                  {/* Simple SVG icons for categories */}
                  {category.id === 'breakfast' && (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                      <path d="M12 2C8.134 2 5 5.134 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.866-3.134-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                  )}
                  {category.id === 'lunch' && (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                      <path d="M12 2l-2 2h-5c-1.105 0-2 .895-2 2v12c0 1.105.895 2 2 2h14c1.105 0 2-.895 2-2V6c0-1.105-.895-2-2-2h-5l-2-2zm0 2.5l1 1h4c.552 0 1 .448 1 1v10c0 .552-.448 1-1 1H7c-.552 0-1-.448-1-1V6.5c0-.552.448-1 1-1h4l1-1z"/>
                    </svg>
                  )}
                  {category.id === 'dinner' && (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                      <path d="M12 2C8.134 2 5 5.134 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.866-3.134-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                    </svg>
                  )}
                  {category.id === 'dessert' && (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                      <path d="M12 2c-4.418 0-8 3.582-8 8 0 3.178 1.848 5.93 4.5 7.36V22l3.5-2 3.5 2v-4.64c2.652-1.43 4.5-4.182 4.5-7.36 0-4.418-3.582-8-8-8zm0 11c-1.657 0-3-1.343-3-3s1.343-3 3-3 3 1.343 3 3-1.343 3-3 3z"/>
                    </svg>
                  )}
                </div>
              </div>
              <div className="category-info">
                <h3>{category.name}</h3>
                <p>{category.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;