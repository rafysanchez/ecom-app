import React from 'react';

export default function ProductDetails({ product, onAdd, onBack }) {
  if (!product) return null;
  return (
    <div className="product-details">
      <button onClick={onBack}>Voltar</button>
      <img src={product.image} alt={product.name} style={{width:'200px',height:'200px',objectFit:'cover'}} />
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p>R$ {product.price.toFixed(2)}</p>
      <button onClick={() => onAdd(product)}>Adicionar ao Carrinho</button>
    </div>
  );
}