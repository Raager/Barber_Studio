const LINKS = [
  { label:'Портфоліо', href:'#portfolio' },
  { label:'Послуги',   href:'#services' },
  { label:'Про мене',  href:'#about' },
  { label:'Ціни',      href:'#pricing' },
  { label:'Контакти',  href:'#contact' },
];

export default function Footer() {
  return (
    <footer style={{ background:'#050505', borderTop:'1px solid rgba(201,168,76,0.07)', padding:'clamp(40px,6vw,60px) 0 clamp(20px,3vw,28px)' }}>
      <div className="container">
        <div style={{ display:'grid', gridTemplateColumns:'1fr auto 1fr', gap:'clamp(24px,4vw,40px)', alignItems:'center', marginBottom:'clamp(28px,4vw,44px)', flexWrap:'wrap' }} className="footer-grid">
          {/* Logo */}
          <div>
            <button onClick={() => window.scrollTo({ top:0, behavior:'smooth' })} style={{ background:'none', border:'none', cursor:'pointer', textAlign:'left' }}>
              <div className="gold-text" style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(20px,3vw,26px)', fontWeight:600 }}>Andriy</div>
              <div style={{ fontFamily:'Manrope,sans-serif', fontSize:8, letterSpacing:'0.32em', color:'rgba(154,149,137,0.42)', marginTop:2 }}>BARBER STUDIO</div>
            </button>
            <p style={{ fontFamily:'Manrope,sans-serif', fontSize:12, color:'rgba(154,149,137,0.45)', marginTop:12, lineHeight:1.65, maxWidth:220, fontWeight:300 }}>
              Мистецтво стилю у кожній деталі. Київ, Україна.
            </p>
          </div>

          {/* Ornament */}
          <div>
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true" opacity="0.22">
              <circle cx="20" cy="20" r="18" stroke="#C9A84C" strokeWidth="0.5" strokeDasharray="3 4"/>
              <path d="M20 4v32M4 20h32" stroke="#C9A84C" strokeWidth="0.4"/>
              <circle cx="20" cy="20" r="2.5" fill="#C9A84C"/>
            </svg>
          </div>

          {/* Nav */}
          <nav style={{ display:'flex', flexWrap:'wrap', gap:'clamp(10px,2vw,18px)', justifyContent:'flex-end' }} aria-label="Навігація підвалу">
            {LINKS.map(l => (
              <button key={l.href} onClick={() => document.querySelector(l.href)?.scrollIntoView({ behavior:'smooth' })} className="hu"
                style={{ background:'none', border:'none', fontFamily:'Manrope,sans-serif', fontSize:11, letterSpacing:'0.14em', color:'rgba(154,149,137,0.55)', cursor:'pointer', transition:'color 0.25s', padding:'2px 0' }}
                onMouseEnter={e => e.currentTarget.style.color='#C9A84C'}
                onMouseLeave={e => e.currentTarget.style.color='rgba(154,149,137,0.55)'}>
                {l.label}
              </button>
            ))}
          </nav>
        </div>

        <div style={{ height:1, background:'linear-gradient(90deg, transparent, rgba(201,168,76,0.13), transparent)', marginBottom:'clamp(16px,2.5vw,22px)' }} />

        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:10 }}>
          <span style={{ fontFamily:'Manrope,sans-serif', fontSize:10, color:'rgba(154,149,137,0.3)', letterSpacing:'0.1em' }}>
            © {new Date().getFullYear()} ANDRIY BARBER STUDIO. УСІ ПРАВА ЗАХИЩЕНІ.
          </span>
          <div style={{ display:'flex', gap:20 }}>
            {['Конфіденційність','Умови'].map(t => (
              <span key={t} style={{ fontFamily:'Manrope,sans-serif', fontSize:10, color:'rgba(154,149,137,0.3)', letterSpacing:'0.1em', cursor:'pointer' }}>{t}</span>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:640px){ .footer-grid{ grid-template-columns:1fr!important } .footer-grid>*:nth-child(2){ display:none } .footer-grid>*:nth-child(3){ justify-content:flex-start!important } }`}</style>
    </footer>
  );
}
