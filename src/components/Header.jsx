

export default function Header({ onNav, cartCount }) {
  return (
    <header style={{
      position:'fixed',
      top:0,
      left:0,
      width:'100vw',
      zIndex:1050,
      background:'linear-gradient(90deg,#ffe5b4 0%,#e0c3fc 100%)',
      boxShadow:'0 2px 8px rgba(0,0,0,0.07)',
      padding:'0.7rem 0',
      borderBottom:'1px solid #f3e6ff'
    }}>
      <div className="container-fluid" style={{maxWidth:'1200px',display:'flex',alignItems:'center',justifyContent:'center',gap:'2rem'}}>
        <div style={{flex:1,display:'flex',justifyContent:'center'}}>
          <h1 className="navbar-brand mb-0 h1" style={{fontWeight:700,fontSize:'2rem',color:'#333'}}>EcomApp</h1>
        </div>
        <nav style={{display:'flex',gap:'1.5rem',marginLeft:'auto'}}>
          <a href="#" onClick={e => {e.preventDefault(); onNav('products');}} style={{fontWeight:600,fontSize:'1.1rem',color:'#222',textDecoration:'none',padding:'0.3rem 1rem',borderRadius:'6px',transition:'background 0.2s'}} onMouseOver={e=>e.target.style.background='#e0c3fc'} onMouseOut={e=>e.target.style.background=''}>Produtos</a>
          <a href="#" onClick={e => {e.preventDefault(); onNav('cart');}} style={{fontWeight:600,fontSize:'1.1rem',color:'#222',textDecoration:'none',padding:'0.3rem 1rem',borderRadius:'6px',transition:'background 0.2s',position:'relative'}} onMouseOver={e=>e.target.style.background='#e0c3fc'} onMouseOut={e=>e.target.style.background=''}>
            Carrinho{cartCount > 0 ? ` (${cartCount})` : ''}
          </a>
        </nav>
      </div>
    </header>
  );
}