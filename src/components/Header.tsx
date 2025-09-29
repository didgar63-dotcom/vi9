export default function Header(){ 
  return (
    <header style={{padding: '1rem 2rem', display:'flex', justifyContent:'space-between', alignItems:'center', borderBottom:'1px solid rgba(0,0,0,0.06)'}}>
      <div style={{fontWeight:700}}>Didgar Luxury</div>
      <nav>
        <a href="/" style={{marginRight:12}}>Home</a>
        <a href="#about" style={{marginRight:12}}>About</a>
        <a href="#services" style={{marginRight:12}}>Services</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}