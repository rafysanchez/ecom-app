import React from 'react';
import ProductCard from './ProductCard';

export default function ProductList({ products, onAdd, onDetails }) {
  return (
    <div className="product-list">
      {products.map(product => (
        <ProductCard key={product.id} product={product} onAdd={onAdd} onDetails={onDetails} />
      ))}
    </div>
  );
}