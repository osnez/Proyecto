import React, { useState } from 'react'
import { IoSearchOutline } from 'react-icons/io5';

import './style.css'

function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    onSearch(e.target.value);
  };

  const handleIconClick = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="search-bar">
      <div className={`search-container-bar ${isOpen ? 'open' : ''}`}>
        <div className="search-icon-bar" onClick={handleIconClick}>
          <IoSearchOutline />
        </div>
        <input
          className='input-bar'
          type="text"
          value={searchTerm}
          onChange={handleSearchChange}
          placeholder="Buscar por nombre"
          autoFocus
        />
      </div>
    </div>
  );
};


export default SearchBar