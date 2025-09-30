import React from 'react';

export default function Footer() {
  return (
    <footer style={{
      position:'fixed',
      bottom:0,
      left:0,
      width:'100%',
      padding:'1.5rem',
      textAlign:'center',
      zIndex:9999,
      backgroundColor:'#1a1a1a',
      color:'#ffffff',
      borderTop:'3px solid #007bff',
      boxShadow:'0 -4px 12px rgba(0,0,0,0.3)',
      fontSize:'14px',
      fontWeight:'500'
    }}>
      <div style={{maxWidth:'1200px', margin:'0 auto'}}>
        <div style={{marginBottom:'0.5rem'}}>
          <strong>&copy; 2025 EcomApp - Sua Loja Online</strong>
        </div>
        <div style={{fontSize:'12px', color:'#cccccc'}}>
          Desenvolvido com React | Todos os direitos reservados
        </div>
      </div>
    </footer>
  );
}