export default function LuxuryPage() {
  return (
    <main style={{padding: '2rem', fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial'}}>
      <section style={{maxWidth:980, margin:'0 auto'}}>
        <header style={{textAlign:'center', padding: '3rem 1rem'}}>
          <h1 style={{fontSize: '2.2rem', margin: 0}}>🌍 Didgar Luxury Global Platform</h1>
          <p style={{marginTop:12, color:'#444'}}>Welcome to the luxury edition of Didgar — the world-class platform.</p>
        </header>

        <section id="about" style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:24, alignItems:'center', marginTop:24}}>
          <div>
            <h2>About Us</h2>
            <p>Didgar Luxury is a curated platform for premium brands, exclusive experiences, and high-end services. We connect discerning clients with unparalleled quality and craftsmanship.</p>
            <ul>
              <li>Curated luxury products</li>
              <li>Bespoke services</li>
              <li>Global network</li>
            </ul>
          </div>
          <div>
            <div style={{background:'#f4f4f4', height:180, borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center'}}>Hero image placeholder</div>
          </div>
        </section>

        <section id="services" style={{marginTop:36}}>
          <h2>Our Services</h2>
          <div style={{display:'flex', gap:12, marginTop:12, flexWrap:'wrap'}}>
            <div style={{flex:'1 1 220px', padding:12, border:'1px solid #eee', borderRadius:8}}>
              <h3>Concierge</h3>
              <p>Personalized concierge for experiences and purchases.</p>
            </div>
            <div style={{flex:'1 1 220px', padding:12, border:'1px solid #eee', borderRadius:8}}>
              <h3>Curations</h3>
              <p>Handpicked collections from top luxury houses.</p>
            </div>
            <div style={{flex:'1 1 220px', padding:12, border:'1px solid #eee', borderRadius:8}}>
              <h3>Events</h3>
              <p>Exclusive events and private viewings worldwide.</p>
            </div>
          </div>
        </section>

        <section id="contact" style={{marginTop:36}}>
          <h2>Contact</h2>
          <p>Interested in collaborating? Email us at <a href="mailto:info@didgar.example">info@didgar.example</a></p>
        </section>
      </section>
    </main>
  );
}
