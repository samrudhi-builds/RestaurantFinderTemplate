import React from 'react';
import './Searchbar.css';

function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <label className="search-bar">
      <span className="field-label">Restaurant or food <span className="field-optional">(optional)</span></span>
      <input
        type="search"
        placeholder="What kind of food? (optional)"
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
        className="search-input"
      />
    </label>
  );
}

export default SearchBar;
