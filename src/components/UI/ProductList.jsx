import React from 'react';

const ProductList = ({ products }) => {
  if (products.length === 0) {
    return <p>No products found.</p>;
  }

  return (
    <div className="product-list">
      {products.map(product => (
        <div key={product.id} className="product-card">
          <h3>{product.name}</h3>
          <p>Category: {product.category}</p>
          <p>Price: ${product.price}</p>
          <p>Rating: ⭐ {product.rating}</p>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
