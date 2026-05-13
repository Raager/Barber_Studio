import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { label: 'Портфоліо', href: '#portfolio' },
  { label: 'Послуги', href: '#services' },
  { label: 'Про мене', href: '#about' },
  { label: 'Відгуки', href: '#testimonials' },
  { label: 'Ціни', href: '#pricing' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleNav = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        className="fixed top-0 left-0 right-0 z-[1000] px-6 md:px-12 py-5"
        style={{
          background: scrolled ? 'rgba(8,8,8,0.9)' : 'transparent',
          backdropFilter: scrolled ? 'blur(30px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(201,168,76,0.08)' : 'none',
          transition: 'all 0.5s cubic-bezier(0.4,0,0.2,1)',
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-3 group">
            <div className="relative w-9 h-9">
              <svg viewBox="0 0 36 36" fill="none" className="w-full h-full">
                <circle cx="18" cy="18" r="17" stroke="url(#ng)" strokeWidth="0.8" />
                <text x="18" y="24" textAnchor="middle" fill="url(#ng2)"
                  style={{ fontFamily: 'Playfair Display, serif', fontSize: '18px', fontStyle: 'italic' }}>A</text>
                <defs>
                  <linearGradient id="ng" x1="0" y1="0" x2="36" y2="36">
                    <stop offset="0%" stopColor="#8B6914" /><stop offset="50%" stopColor="#E8C97A" /><stop offset="100%" stopColor="#C9A84C" />
                  </linearGradient>
                  <linearGradient id="ng2" x1="0" y1="0" x2="36" y2="36">
                    <stop offset="0%" stopColor="#C9A84C" /><stop offset="100%" stopColor="#E8C97A" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div>
              <span className="gold-text" style={{ fontFamily: 'Playfair Display, serif', fontSize: '18px', fontWeight: 600 }}>
                Andriy
              </span>
              <span style={{ color: 'rgba(154,149,137,0.7)', fontFamily: 'Manrope', fontSize: '10px', letterSpacing: '0.25em', display: 'block', marginTop: '-3px' }}>
                BARBER STUDIO
              </span>
            </div>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleNav(item.href)}
                className="hover-underline"
                style={{ color: 'rgba(245,240,232,0.7)', fontFamily: 'Manrope', fontSize: '13px', letterSpacing: '0.08em', fontWeight: 500, transition: 'color 0.3s', background: 'none', border: 'none' }}
                onMouseEnter={e => e.target.style.color = '#F5F0E8'}
                onMouseLeave={e => e.target.style.color = 'rgba(245,240,232,0.7)'}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={() => handleNav('#contact')}
              className="group relative overflow-hidden px-6 py-2.5"
              style={{
                border: '1px solid rgba(201,168,76,0.4)',
                fontFamily: 'Manrope', fontSize: '12px', letterSpacing: '0.15em', fontWeight: 600,
                color: '#C9A84C', background: 'transparent', transition: 'all 0.3s',
              }}
              onMouseEnter={e => { e.currentTarget.style.background = 'rgba(201,168,76,0.1)'; e.currentTarget.style.borderColor = 'rgba(201,168,76,0.7)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(201,168,76,0.4)'; }}
            >
              ЗАПИСАТИСЯ
            </button>
          </div>

          {/* Mobile burger */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden relative w-8 h-8 flex flex-col justify-center gap-1.5">
            <motion.span animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 8 : 0 }}
              transition={{ duration: 0.3 }}
              style={{ display: 'block', height: '1px', background: '#C9A84C', transformOrigin: 'center' }}
            />
            <motion.span animate={{ opacity: menuOpen ? 0 : 1, x: menuOpen ? 10 : 0 }}
              transition={{ duration: 0.3 }}
              style={{ display: 'block', height: '1px', background: '#C9A84C' }}
            />
            <motion.span animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -8 : 0 }}
              transition={{ duration: 0.3 }}
              style={{ display: 'block', height: '1px', background: '#C9A84C', transformOrigin: 'center' }}
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="fixed inset-0 z-[999] flex flex-col"
            style={{ background: '#080808' }}
          >
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full"
              style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)' }} />

            <div className="flex-1 flex flex-col justify-center px-10">
              {navItems.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 + 0.1, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                  className="border-b py-6"
                  style={{ borderColor: 'rgba(201,168,76,0.1)' }}
                >
                  <button
                    onClick={() => handleNav(item.href)}
                    style={{ fontFamily: 'Playfair Display, serif', fontSize: '36px', color: '#F5F0E8', background: 'none', border: 'none', textAlign: 'left' }}
                    onMouseEnter={e => e.target.style.color = '#C9A84C'}
                    onMouseLeave={e => e.target.style.color = '#F5F0E8'}
                  >
                    {item.label}
                  </button>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                className="mt-10"
              >
                <button
                  onClick={() => handleNav('#contact')}
                  className="w-full py-4"
                  style={{ background: 'linear-gradient(135deg, #C9A84C, #8B6914)', fontFamily: 'Manrope', fontSize: '13px', letterSpacing: '0.2em', fontWeight: 700, color: '#080808', border: 'none' }}
                >
                  ЗАПИСАТИСЯ ЗАРАЗ
                </button>
              </motion.div>
            </div>

            <div className="px-10 pb-10">
              <p style={{ fontFamily: 'Manrope', fontSize: '11px', color: 'rgba(154,149,137,0.5)', letterSpacing: '0.2em' }}>
                © 2024 ANDRIY BARBER STUDIO
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
