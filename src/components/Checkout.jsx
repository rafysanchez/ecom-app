
import React, { useState } from 'react';

const mockAddresses = [
  {
    id: 1,
    name: 'rafael sanchez portal',
    address: 'Rua Almirante Barroso 669, Centro, Peruíbe, SP, 11770126, Brasil',
    phone: '5513981020092',
  },
  {
    id: 2,
    name: 'rafael sanchez portal',
    address: 'Rua Alberto Nagib Rizkallah 34, Jardim Catanduva, São Paulo, SP, 05758010, Brasil',
    phone: '949678051',
  },
];

export default function Checkout({ cartItems, total, onBack }) {
  const [selectedAddress, setSelectedAddress] = useState(mockAddresses[0].id);
  const [paymentMethod, setPaymentMethod] = useState('credit');
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const shipping = 15.00;
  const finalTotal = subtotal + shipping;

  function handleConfirmOrder() {
    setOrderConfirmed(true);
  }

  if (orderConfirmed) {
    return (
      <div style={{maxWidth:'800px', margin:'2rem auto', padding:'0 1rem', textAlign:'center'}}>
        <div style={{backgroundColor:'#f8f9fa', padding:'2rem', borderRadius:'8px', marginBottom:'2rem'}}>
          <h2 style={{color:'#28a745', marginBottom:'1rem'}}>✅ Pedido Confirmado!</h2>
          <p style={{fontSize:'1.1rem', marginBottom:'1rem'}}>Seu pedido foi processado com sucesso.</p>
          <p style={{color:'#666'}}>Você receberá um email de confirmação em breve.</p>
        </div>
        <button 
          onClick={onBack}
          style={{
            backgroundColor:'#000',
            color:'white',
            border:'none',
            padding:'1rem 2rem',
            borderRadius:'4px',
            fontWeight:'bold',
            fontSize:'16px',
            cursor:'pointer'
          }}
        >
          Voltar às Compras
        </button>
      </div>
    );
  }

  return (
    <div style={{maxWidth:'1200px', margin:'2rem auto', padding:'0 1rem'}}>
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
      
      <h2 style={{fontSize:'2rem', fontWeight:'bold', color:'#333', marginBottom:'2rem'}}>Finalizar Compra</h2>
      
      {cartItems.length === 0 ? (
        <p style={{textAlign:'center', fontSize:'1.2rem', color:'#666'}}>Seu carrinho está vazio.</p>
      ) : (
        <div style={{display:'flex', gap:'2rem'}}>
          {/* Left Column - Checkout Form */}
          <div style={{flex:'2'}}>
            {/* Delivery Address */}
            <div style={{backgroundColor:'white', padding:'1.5rem', borderRadius:'8px', marginBottom:'2rem', boxShadow:'0 2px 4px rgba(0,0,0,0.1)'}}>
              <h3 style={{fontSize:'1.3rem', fontWeight:'bold', color:'#333', marginBottom:'1rem'}}>Endereço de Entrega</h3>
              {mockAddresses.map(addr => (
                <div key={addr.id} style={{marginBottom:'1rem', padding:'1rem', border:'1px solid #ddd', borderRadius:'4px'}}>
                  <label style={{display:'flex', alignItems:'center', gap:'0.5rem', cursor:'pointer'}}>
                    <input 
                      type="radio" 
                      name="address" 
                      checked={selectedAddress === addr.id} 
                      onChange={() => setSelectedAddress(addr.id)}
                      style={{accentColor:'#000'}}
                    />
                    <span style={{fontWeight:'bold'}}>{addr.name}</span>
                  </label>
                  <div style={{marginLeft:'1.5rem', marginTop:'0.5rem', color:'#666'}}>
                    <div>{addr.address}</div>
                    <div>Telefone: {addr.phone}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Payment Method */}
            <div style={{backgroundColor:'white', padding:'1.5rem', borderRadius:'8px', marginBottom:'2rem', boxShadow:'0 2px 4px rgba(0,0,0,0.1)'}}>
              <h3 style={{fontSize:'1.3rem', fontWeight:'bold', color:'#333', marginBottom:'1rem'}}>Forma de Pagamento</h3>
              <div style={{display:'flex', gap:'1rem'}}>
                <label style={{display:'flex', alignItems:'center', gap:'0.5rem', cursor:'pointer'}}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="credit" 
                    checked={paymentMethod === 'credit'} 
                    onChange={e => setPaymentMethod(e.target.value)}
                    style={{accentColor:'#000'}}
                  />
                  <span>Cartão de Crédito</span>
                </label>
                <label style={{display:'flex', alignItems:'center', gap:'0.5rem', cursor:'pointer'}}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="pix" 
                    checked={paymentMethod === 'pix'} 
                    onChange={e => setPaymentMethod(e.target.value)}
                    style={{accentColor:'#000'}}
                  />
                  <span>PIX</span>
                </label>
                <label style={{display:'flex', alignItems:'center', gap:'0.5rem', cursor:'pointer'}}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="boleto" 
                    checked={paymentMethod === 'boleto'} 
                    onChange={e => setPaymentMethod(e.target.value)}
                    style={{accentColor:'#000'}}
                  />
                  <span>Boleto</span>
                </label>
              </div>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div style={{flex:'1'}}>
            <div style={{backgroundColor:'white', padding:'1.5rem', borderRadius:'8px', boxShadow:'0 2px 4px rgba(0,0,0,0.1)'}}>
              <h3 style={{fontSize:'1.3rem', fontWeight:'bold', color:'#333', marginBottom:'1rem'}}>Resumo do Pedido</h3>
              
              {/* Order Items */}
              <div style={{marginBottom:'1rem'}}>
                {cartItems.map(item => (
                  <div key={item.id} style={{display:'flex', justifyContent:'space-between', padding:'0.5rem 0', borderBottom:'1px solid #eee'}}>
                    <div>
                      <div style={{fontWeight:'500'}}>{item.name}</div>
                      <div style={{fontSize:'0.9rem', color:'#666'}}>Qtd: {item.qty}</div>
                    </div>
                    <div style={{fontWeight:'bold'}}>R$ {(item.price * item.qty).toFixed(2)}</div>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div style={{borderTop:'1px solid #ddd', paddingTop:'1rem'}}>
                <div style={{display:'flex', justifyContent:'space-between', marginBottom:'0.5rem'}}>
                  <span>Subtotal</span>
                  <span>R$ {subtotal.toFixed(2)}</span>
                </div>
                <div style={{display:'flex', justifyContent:'space-between', marginBottom:'0.5rem'}}>
                  <span>Frete</span>
                  <span>R$ {shipping.toFixed(2)}</span>
                </div>
                <div style={{display:'flex', justifyContent:'space-between', fontSize:'1.1rem', fontWeight:'bold', borderTop:'1px solid #ddd', paddingTop:'0.5rem'}}>
                  <span>Total</span>
                  <span>R$ {finalTotal.toFixed(2)}</span>
                </div>
              </div>

              <button 
                onClick={handleConfirmOrder}
                style={{
                  width:'100%',
                  padding:'1rem',
                  backgroundColor:'#000',
                  color:'white',
                  border:'none',
                  borderRadius:'4px',
                  fontWeight:'bold',
                  fontSize:'16px',
                  cursor:'pointer',
                  marginTop:'1.5rem'
                }}
              >
                CONFIRMAR PEDIDO
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
