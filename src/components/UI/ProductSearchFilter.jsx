import React, { useState } from 'react';

const ProductSearchFilter = () => {
  // ✅ Mock product data (replace with props or API later)
  const products = [
    { id: 1, name: 'Nike Air Max', category: 'Shoes', price: 120, rating: 4 },
    { id: 2, name: 'Adidas Hoodie', category: 'Clothing', price: 60, rating: 5 },
    { id: 3, name: 'Apple iPhone', category: 'Electronics', price: 999, rating: 5 },
    { id: 4, name: 'Samsung Galaxy', category: 'Electronics', price: 899, rating: 4 },
    { id: 5, name: 'Puma Sneakers', category: 'Shoes', price: 80, rating: 3 },
  ];

  // ✅ State
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [priceRange, setPriceRange] = useState('All');
  const [rating, setRating] = useState('All');

  // ✅ Filtering logic
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = category === 'All' || product.category === category;
    const matchesPrice =
      priceRange === 'All' ||
      (priceRange === '0-100' && product.price <= 100) ||
      (priceRange === '101-500' && product.price > 100 && product.price <= 500) ||
      (priceRange === '501-1000' && product.price > 500 && product.price <= 1000);
    const matchesRating = rating === 'All' || product.rating === parseInt(rating);

    return matchesSearch && matchesCategory && matchesPrice && matchesRating;
  });

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h2 className="text-xl font-bold mb-4">Product Search & Filter</h2>

      {/* 🔍 Controls (responsive grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {/* Search */}
        <input
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="p-2 border rounded-md w-full"
        />

        {/* Category */}
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          className="p-2 border rounded-md w-full"
        >
          <option value="All">All Categories</option>
          <option value="Shoes">Shoes</option>
          <option value="Clothing">Clothing</option>
          <option value="Electronics">Electronics</option>
        </select>

        {/* Price */}
        <select
          value={priceRange}
          onChange={e => setPriceRange(e.target.value)}
          className="p-2 border rounded-md w-full"
        >
          <option value="All">All Prices</option>
          <option value="0-100">$0 - $100</option>
          <option value="101-500">$101 - $500</option>
          <option value="501-1000">$501 - $1000</option>
        </select>

        {/* Rating */}
        <select
          value={rating}
          onChange={e => setRating(e.target.value)}
          className="p-2 border rounded-md w-full"
        >
          <option value="All">All Ratings</option>
          <option value="5">5 Stars</option>
          <option value="4">4 Stars</option>
          <option value="3">3 Stars</option>
        </select>
      </div>

      {/* 📦 Products */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <div
              key={product.id}
              className="border rounded-lg p-4 shadow-sm hover:shadow-md transition"
            >
              <h3 className="font-semibold">{product.name}</h3>
              <p className="text-sm text-gray-600">Category: {product.category}</p>
              <p className="text-sm">Price: ${product.price}</p>
              <p className="text-sm">Rating: ⭐ {product.rating}</p>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center text-gray-500">
            No products match your criteria.
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductSearchFilter;
