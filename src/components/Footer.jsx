import { motion } from 'framer-motion';

const footerLinks = [
  { label: 'Портфоліо', href: '#portfolio' },
  { label: 'Послуги', href: '#services' },
  { label: 'Про мене', href: '#about' },
  { label: 'Ціни', href: '#pricing' },
  { label: 'Контакти', href: '#contact' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: '#050505', borderTop: '1px solid rgba(201,168,76,0.08)', padding: '64px 0 32px' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 clamp(24px, 5vw, 60px)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', gap: '40px', marginBottom: '48px', flexWrap: 'wrap' }}>

          {/* Logo + tagline */}
          <div>
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{ background: 'none', border: 'none', textAlign: 'left', cursor: 'none' }}>
              <div className="gold-text" style={{ fontFamily: 'Playfair Display, serif', fontSize: '28px', fontWeight: 600 }}>
                Andriy
              </div>
              <div style={{ fontFamily: 'Manrope', fontSize: '9px', letterSpacing: '0.35em', color: 'rgba(154,149,137,0.5)', marginTop: '2px' }}>
                BARBER STUDIO
              </div>
            </button>
            <p style={{ fontFamily: 'Manrope', fontSize: '13px', color: 'rgba(154,149,137,0.5)', marginTop: '16px', lineHeight: 1.6, maxWidth: '240px', fontWeight: 300 }}>
              Мистецтво стилю у кожній деталі. Київ, Україна.
            </p>
          </div>

          {/* Center ornament */}
          <div style={{ textAlign: 'center' }}>
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" opacity="0.3">
              <circle cx="24" cy="24" r="22" stroke="#C9A84C" strokeWidth="0.5" strokeDasharray="3 4" />
              <path d="M24 8v32M8 24h32" stroke="#C9A84C" strokeWidth="0.5" />
              <circle cx="24" cy="24" r="3" fill="#C9A84C" />
            </svg>
          </div>

          {/* Nav links */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'flex-end' }}>
            {footerLinks.map((link, i) => (
              <button
                key={i}
                onClick={() => document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' })}
                className="hover-underline"
                style={{ background: 'none', border: 'none', fontFamily: 'Manrope', fontSize: '12px', letterSpacing: '0.15em', color: 'rgba(154,149,137,0.6)', transition: 'color 0.3s', cursor: 'none' }}
                onMouseEnter={e => e.target.style.color = '#C9A84C'}
                onMouseLeave={e => e.target.style.color = 'rgba(154,149,137,0.6)'}
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.15), transparent)', marginBottom: '28px' }} />

        {/* Bottom bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <span style={{ fontFamily: 'Manrope', fontSize: '11px', color: 'rgba(154,149,137,0.35)', letterSpacing: '0.1em' }}>
            © {year} ANDRIY BARBER STUDIO. УСІ ПРАВА ЗАХИЩЕНІ.
          </span>
          <div style={{ display: 'flex', gap: '24px' }}>
            {['Конфіденційність', 'Умови'].map((t, i) => (
              <span key={i} style={{ fontFamily: 'Manrope', fontSize: '11px', color: 'rgba(154,149,137,0.35)', letterSpacing: '0.1em', cursor: 'none' }}>
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
