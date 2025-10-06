import React, { useState } from 'react';
import './style.css';

function Filters({ onFilterChange }) {
  const [activeFilter, setActiveFilter] = useState("Todo");
  const categories = ["Todo", "Cristaleria", "Herramientas", "Reactivos"];

  const handleClick = (category) => {
    setActiveFilter(category);
    onFilterChange(category);
  };

  return (
    <div className="filters">
      {categories.map((category, index) => (
        <button
          key={index}
          className={`filter-button ${activeFilter === category ? 'active' : ''}`}
          onClick={() => handleClick(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default Filters;
