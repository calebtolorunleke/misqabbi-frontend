import React from 'react';

const Filters = ({ filters, onFilterChange }) => {
  return (
    <div className="filters">
      {/* Category Filter */}
      <div>
        <label>Category:</label>
        <select value={filters.category} onChange={e => onFilterChange('category', e.target.value)}>
          <option value="">All</option>
          <option value="electronics">Electronics</option>
          <option value="clothing">Clothing</option>
          <option value="books">Books</option>
        </select>
      </div>

      {/* Price Filter */}
      <div>
        <label>Price:</label>
        <select value={filters.price} onChange={e => onFilterChange('price', e.target.value)}>
          <option value="">All</option>
          <option value="0-50">$0 - $50</option>
          <option value="50-100">$50 - $100</option>
          <option value="100-500">$100 - $500</option>
        </select>
      </div>

      {/* Rating Filter */}
      <div>
        <label>Rating:</label>
        <select value={filters.rating} onChange={e => onFilterChange('rating', e.target.value)}>
          <option value="">All</option>
          <option value="4">4★ & above</option>
          <option value="3">3★ & above</option>
          <option value="2">2★ & above</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;
