import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV = [
  { label: 'Портфоліо', href: '#portfolio' },
  { label: 'Послуги',   href: '#services' },
  { label: 'Про мене',  href: '#about' },
  { label: 'Відгуки',   href: '#testimonials' },
  { label: 'Ціни',      href: '#pricing' },
];

const scrollTo = (href) => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const go = useCallback((href) => { setOpen(false); setTimeout(() => scrollTo(href), open ? 300 : 0); }, [open]);

  return (
    <>
      <motion.nav initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.15, duration: 0.7 }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
          padding: 'clamp(14px,2vw,20px) clamp(20px,5vw,48px)',
          background: scrolled ? 'rgba(8,8,8,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(24px)' : 'none',
          WebkitBackdropFilter: scrolled ? 'blur(24px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(201,168,76,0.08)' : 'none',
          transition: 'background 0.4s, border-color 0.4s',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
        {/* Logo */}
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{ background: 'none', border: 'none', display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
          <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
            <circle cx="15" cy="15" r="13.5" stroke="url(#nb1)" strokeWidth="0.7"/>
            <text x="15" y="20" textAnchor="middle" fill="url(#nb2)"
              style={{ fontFamily:"'Playfair Display',serif", fontSize:15, fontStyle:'italic', fontWeight:700 }}>A</text>
            <defs>
              <linearGradient id="nb1" x1="0" y1="0" x2="30" y2="30"><stop offset="0%" stopColor="#8B6914"/><stop offset="50%" stopColor="#E8C97A"/><stop offset="100%" stopColor="#C9A84C"/></linearGradient>
              <linearGradient id="nb2" x1="0" y1="0" x2="30" y2="30"><stop offset="0%" stopColor="#C9A84C"/><stop offset="100%" stopColor="#E8C97A"/></linearGradient>
            </defs>
          </svg>
          <div>
            <span className="gold-text" style={{ fontFamily:"'Playfair Display',serif", fontSize:16, fontWeight:700, display:'block' }}>Andriy</span>
            <span style={{ fontFamily:'Manrope,sans-serif', fontSize:8, letterSpacing:'0.3em', color:'rgba(154,149,137,0.5)', display:'block', marginTop:-2 }}>BARBER STUDIO</span>
          </div>
        </button>

        {/* Desktop nav */}
        <div style={{ display:'flex', gap:'clamp(16px,2.5vw,32px)', alignItems:'center' }} className="hidden-mobile">
          {NAV.map(n => (
            <button key={n.href} onClick={() => go(n.href)} className="hu"
              style={{ background:'none', border:'none', color:'rgba(245,240,232,0.65)', fontFamily:'Manrope,sans-serif', fontSize:12, letterSpacing:'0.08em', fontWeight:500, cursor:'pointer', padding:'4px 0', transition:'color 0.25s' }}
              onMouseEnter={e => e.currentTarget.style.color='#F5F0E8'}
              onMouseLeave={e => e.currentTarget.style.color='rgba(245,240,232,0.65)'}
            >{n.label}</button>
          ))}
        </div>

        {/* CTA */}
        <button onClick={() => go('#contact')} className="hidden-mobile"
          style={{ background:'transparent', border:'1px solid rgba(201,168,76,0.38)', padding:'9px 22px', fontFamily:'Manrope,sans-serif', fontSize:11, letterSpacing:'0.18em', fontWeight:700, color:'#C9A84C', cursor:'pointer', transition:'all 0.25s' }}
          onMouseEnter={e => { e.currentTarget.style.background='rgba(201,168,76,0.1)'; e.currentTarget.style.borderColor='rgba(201,168,76,0.7)'; }}
          onMouseLeave={e => { e.currentTarget.style.background='transparent'; e.currentTarget.style.borderColor='rgba(201,168,76,0.38)'; }}
        >ЗАПИСАТИСЯ</button>

        {/* Burger — mobile only */}
        <button onClick={() => setOpen(o => !o)} aria-label={open ? 'Закрити меню' : 'Відкрити меню'}
          style={{ display:'none', flexDirection:'column', gap:5, background:'none', border:'none', cursor:'pointer', padding:8 }}
          className="show-mobile"
        >
          {[0,1,2].map(i => (
            <motion.span key={i}
              animate={open
                ? i===0 ? { rotate:45,  y:7,  opacity:1 }
                : i===1 ? { opacity:0, x:8 }
                : { rotate:-45, y:-7, opacity:1 }
                : { rotate:0, y:0, opacity:1, x:0 }}
              transition={{ duration:0.28 }}
              style={{ display:'block', width:22, height:1, background:'#C9A84C', transformOrigin:'center' }}
            />
          ))}
        </button>
      </motion.nav>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {open && (
          <motion.div initial={{ x:'100%' }} animate={{ x:0 }} exit={{ x:'100%' }}
            transition={{ duration:0.42, ease:[0.4,0,0.2,1] }}
            style={{ position:'fixed', inset:0, zIndex:999, background:'#080808', display:'flex', flexDirection:'column', padding:'100px clamp(24px,8vw,64px) 40px' }}>
            <div style={{ position:'absolute', top:'40%', left:'50%', transform:'translate(-50%,-50%)', width:300, height:300, borderRadius:'50%', background:'radial-gradient(circle, rgba(201,168,76,0.05) 0%, transparent 70%)', pointerEvents:'none' }} />
            {NAV.map((n, i) => (
              <motion.div key={n.href} initial={{ opacity:0, x:40 }} animate={{ opacity:1, x:0 }} transition={{ delay:i*0.07+0.05 }}
                style={{ borderBottom:'1px solid rgba(201,168,76,0.09)', paddingBlock:18 }}>
                <button onClick={() => go(n.href)}
                  style={{ background:'none', border:'none', fontFamily:"'Playfair Display',serif", fontSize:'clamp(28px,7vw,44px)', color:'#F5F0E8', cursor:'pointer', textAlign:'left', transition:'color 0.25s' }}
                  onMouseEnter={e => e.currentTarget.style.color='#C9A84C'}
                  onMouseLeave={e => e.currentTarget.style.color='#F5F0E8'}
                >{n.label}</button>
              </motion.div>
            ))}
            <motion.button initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.42 }}
              onClick={() => go('#contact')}
              style={{ marginTop:32, padding:'16px 24px', background:'linear-gradient(135deg,#C9A84C,#8B6914)', border:'none', fontFamily:'Manrope,sans-serif', fontSize:12, letterSpacing:'0.22em', fontWeight:700, color:'#080808', cursor:'pointer' }}>
              ЗАПИСАТИСЯ ЗАРАЗ
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile   { display: flex !important; }
        }
      `}</style>
    </>
  );
}
