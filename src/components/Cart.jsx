import React, { useState } from 'react';

export default function Cart({ items, onChangeQty, onRemove, onBack, onCheckout }) {
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);

  const subtotal = items.reduce((acc, item) => acc + item.price * item.qty, 0);
  const total = subtotal - discount;

  function handleApplyCoupon() {
    // Exemplo: cupom "DEV10" dá 10 de desconto
    if (coupon.trim().toUpperCase() === 'DEV10') {
      setDiscount(10);
    } else {
      setDiscount(0);
    }
  }

  return (
    <div style={{maxWidth:'1000px', margin:'2rem auto', padding:'0 1rem'}}>
      {items.length === 0 ? (
        <div>
          <button 
            onClick={onBack} 
            style={{
              backgroundColor:'#000',
              color:'white',
              border:'none',
              padding:'0.5rem 1rem',
              borderRadius:'4px',
              cursor:'pointer',
              marginBottom:'1rem',
              fontSize:'14px'
            }}
          >
            Voltar
          </button>
          <p style={{textAlign:'center', fontSize:'1.2rem', color:'#666'}}>Carrinho vazio.</p>
        </div>
      ) : (
        <div>
          {/* Back Button positioned closer to table */}
          <button 
            onClick={onBack} 
            style={{
              backgroundColor:'#000',
              color:'white',
              border:'none',
              padding:'0.5rem 1rem',
              borderRadius:'4px',
              cursor:'pointer',
              marginBottom:'1rem',
              fontSize:'14px'
            }}
          >
            Voltar
          </button>
          
          {/* Product Table */}
          <table style={{width:'100%', borderCollapse:'collapse', backgroundColor:'white', borderRadius:'8px', overflow:'hidden', boxShadow:'0 2px 8px rgba(0,0,0,0.1)', marginBottom:'2rem'}}>
            <thead style={{backgroundColor:'#f5f5f5'}}>
              <tr>
                <th style={{padding:'1rem', textAlign:'left', fontWeight:'600', color:'#333', borderBottom:'1px solid #ddd'}}>Product</th>
                <th style={{padding:'1rem', textAlign:'left', fontWeight:'600', color:'#333', borderBottom:'1px solid #ddd'}}>Price</th>
                <th style={{padding:'1rem', textAlign:'left', fontWeight:'600', color:'#333', borderBottom:'1px solid #ddd'}}>Quantity</th>
                <th style={{padding:'1rem', textAlign:'left', fontWeight:'600', color:'#333', borderBottom:'1px solid #ddd'}}>Subtotal</th>
                <th style={{padding:'1rem', textAlign:'center', fontWeight:'600', color:'#333', borderBottom:'1px solid #ddd', width:'60px'}}></th>
              </tr>
            </thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id} style={{backgroundColor:'#fafafa', borderBottom:'1px solid #e9ecef'}}>
                  <td style={{padding:'1rem'}}>
                    <div style={{display:'flex', alignItems:'center', gap:'1rem'}}>
                      <div style={{width:'40px', height:'40px', backgroundColor:'#f0f0f0', borderRadius:'4px', display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden'}}>
                        <img src={item.image} alt={item.name} style={{maxWidth:'100%', maxHeight:'100%', objectFit:'cover'}} />
                      </div>
                      <span style={{fontWeight:'500', color:'#333'}}>{item.name}</span>
                    </div>
                  </td>
                  <td style={{padding:'1rem', fontWeight:'bold', color:'#333'}}>R$ {item.price.toFixed(2)}</td>
                  <td style={{padding:'1rem'}}>
                    <input 
                      type="number" 
                      min="1" 
                      value={item.qty} 
                      onChange={e => onChangeQty(item.id, Number(e.target.value))} 
                      style={{
                        width:'60px', 
                        padding:'0.4rem', 
                        border:'1px solid #ddd', 
                        borderRadius:'4px', 
                        textAlign:'center',
                        fontSize:'14px'
                      }} 
                    />
                  </td>
                  <td style={{padding:'1rem', fontWeight:'bold', color:'#333'}}>R$ {(item.price * item.qty).toFixed(2)}</td>
                  <td style={{padding:'1rem', textAlign:'center'}}>
                    <button 
                      onClick={() => onRemove(item.id)} 
                      style={{
                        width:'24px', 
                        height:'24px', 
                        backgroundColor:'#000', 
                        color:'white',
                        border:'none',
                        display:'flex', 
                        alignItems:'center', 
                        justifyContent:'center', 
                        cursor:'pointer',
                        fontSize:'14px',
                        borderRadius:'2px'
                      }}
                    >
                      ×
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Bottom Section - Side by Side */}
          <div style={{display:'flex', justifyContent:'space-between', gap:'2rem'}}>
            {/* Promotion Code Section */}
            <div style={{flex:'1', maxWidth:'400px'}}>
              <h5 style={{fontWeight:'bold', color:'#333', marginBottom:'1rem'}}>Promotion Code</h5>
              <div style={{display:'flex', gap:'0.5rem'}}>
                <input 
                  type="text" 
                  placeholder="Coupon code" 
                  value={coupon} 
                  onChange={e => setCoupon(e.target.value)}
                  style={{
                    flex:'1',
                    padding:'0.75rem',
                    border:'1px solid #ddd',
                    borderRadius:'4px',
                    fontSize:'14px'
                  }}
                />
                <button 
                  onClick={handleApplyCoupon}
                  style={{
                    padding:'0.75rem 1.5rem',
                    backgroundColor:'#000',
                    color:'white',
                    border:'none',
                    borderRadius:'4px',
                    fontWeight:'bold',
                    cursor:'pointer',
                    fontSize:'14px'
                  }}
                >
                  APPLY COUPON
                </button>
              </div>
              {discount > 0 && (
                <div style={{color:'#28a745', marginTop:'0.5rem', fontSize:'14px'}}>
                  Cupom aplicado: -R$ {discount.toFixed(2)}
                </div>
              )}
            </div>

            {/* Cart Totals Section */}
            <div style={{flex:'1', maxWidth:'400px'}}>
              <h5 style={{fontWeight:'bold', color:'#333', marginBottom:'1rem'}}>Cart Totals</h5>
              <div style={{marginBottom:'1rem'}}>
                <div style={{display:'flex', justifyContent:'space-between', padding:'0.5rem 0'}}>
                  <span>Subtotal</span>
                  <span>R$ {subtotal.toFixed(2)}</span>
                </div>
                <div style={{display:'flex', justifyContent:'space-between', padding:'0.5rem 0', fontWeight:'bold'}}>
                  <span>Total</span>
                  <span>R$ {total.toFixed(2)}</span>
                </div>
              </div>
              <button 
                onClick={onCheckout}
                style={{
                  width:'100%',
                  padding:'1rem',
                  backgroundColor:'#000',
                  color:'white',
                  border:'none',
                  borderRadius:'4px',
                  fontWeight:'bold',
                  fontSize:'16px',
                  cursor:'pointer'
                }}
              >
                PROCEED TO CHECKOUT
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}