import React from 'react';

export default function ProductCard({ product, onAdd, onDetails }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <div className="price">R$ {product.price.toFixed(2)}</div>
      <button onClick={() => onAdd(product)}>Adicionar ao Carrinho</button>
      <button className="details-btn" onClick={() => onDetails(product)}>Detalhes</button>
    </div>
  );
}