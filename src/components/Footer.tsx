export default function Footer(){
  return (
    <footer style={{padding:'2rem', borderTop:'1px solid rgba(0,0,0,0.06)', textAlign:'center', marginTop:40}}>
      <small>© {new Date().getFullYear()} Didgar Luxury — All rights reserved.</small>
    </footer>
  );
}