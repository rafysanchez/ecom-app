import React, { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import ProductList from './components/ProductList';
import ProductDetails from './components/ProductDetails';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import productsData from './data/products';
import { CartProvider, useCart } from './context/CartContext';

function MainApp() {
  const [page, setPage] = useState('products');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const productsPerPage = 8; // 4 colunas x 2 linhas
  const { items, addToCart, changeQty, removeFromCart } = useCart();

  // Paginação
  const totalPages = Math.ceil(productsData.length / productsPerPage);
  const paginatedProducts = productsData.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  function handleAddToCart(product) {
    addToCart(product);
  }

  function handleDetails(product) {
    setSelectedProduct(product);
    setPage('details');
  }

  function handleBack() {
    if (page === 'checkout') {
      setPage('cart');
    } else {
      setPage('products');
      setSelectedProduct(null);
    }
  }

  function handleNav(target) {
    if (target === 'products') {
      setPage('products');
      setSelectedProduct(null);
    } else if (target === 'cart') {
      setPage('cart');
    }
  }

  function handleCheckout() {
    setPage('checkout');
  }

  const cartTotal = items.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="app-container">
      <Header onNav={handleNav} cartCount={items.length} />
      <main style={{minHeight:'60vh', paddingBottom:'120px'}}>
        {page === 'products' && (
          <>
            <ProductList products={paginatedProducts} onAdd={handleAddToCart} onDetails={handleDetails} />
            <div style={{display:'flex',justifyContent:'center',margin:'1rem'}}>
              <button disabled={currentPage===1} onClick={()=>setCurrentPage(p=>p-1)}>Anterior</button>
              <span style={{margin:'0 1rem'}}>Página {currentPage} de {totalPages}</span>
              <button disabled={currentPage===totalPages} onClick={()=>setCurrentPage(p=>p+1)}>Próxima</button>
            </div>
          </>
        )}
        {page === 'details' && (
          <ProductDetails product={selectedProduct} onAdd={handleAddToCart} onBack={handleBack} />
        )}
        {page === 'cart' && (
          <Cart items={items} onChangeQty={changeQty} onRemove={removeFromCart} onBack={handleBack} onCheckout={handleCheckout} />
        )}
        {page === 'checkout' && (
          <Checkout cartItems={items} total={cartTotal} onBack={handleBack} />  
        )}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <MainApp />
    </CartProvider>
  );
}
