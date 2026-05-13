import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';

const Particle = ({ style }) => <div className="particle" style={style} />;

export default function Hero() {
  const particles = Array.from({ length: 18 }, (_, i) => ({
    left: `${Math.random() * 100}%`,
    width: `${Math.random() * 3 + 1}px`,
    height: `${Math.random() * 3 + 1}px`,
    background: i % 3 === 0 ? '#C9A84C' : i % 3 === 1 ? '#E8C97A' : 'rgba(201,168,76,0.4)',
    animationDuration: `${Math.random() * 15 + 10}s`,
    animationDelay: `${Math.random() * 10}s`,
    opacity: Math.random() * 0.6 + 0.2,
  }));

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center grid-bg" style={{ paddingTop: '80px' }}>
      {/* Particles */}
      {particles.map((p, i) => <Particle key={i} style={p} />)}

      {/* Radial glow bg */}
      <div className="absolute inset-0 pointer-events-none">
        <div style={{
          position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
          width: '800px', height: '600px',
          background: 'radial-gradient(ellipse, rgba(201,168,76,0.07) 0%, transparent 70%)',
        }} />
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%',
          background: 'linear-gradient(to top, #080808 0%, transparent 100%)',
        }} />
      </div>

      {/* Decorative lines */}
      <div style={{ position: 'absolute', top: '15%', left: '5%', width: '1px', height: '200px', background: 'linear-gradient(to bottom, transparent, rgba(201,168,76,0.3), transparent)' }} />
      <div style={{ position: 'absolute', top: '15%', right: '5%', width: '1px', height: '200px', background: 'linear-gradient(to bottom, transparent, rgba(201,168,76,0.3), transparent)' }} />

      {/* Spinning ornament */}
      <div className="absolute spin-slow opacity-20" style={{ top: '10%', right: '8%', width: '120px', height: '120px' }}>
        <svg viewBox="0 0 120 120" fill="none" width="120" height="120">
          <circle cx="60" cy="60" r="55" stroke="#C9A84C" strokeWidth="0.5" strokeDasharray="3 6" />
          <circle cx="60" cy="60" r="45" stroke="#C9A84C" strokeWidth="0.3" strokeDasharray="1 4" />
          {[0,45,90,135].map(a => (
            <line key={a} x1="60" y1="5" x2="60" y2="15" stroke="#C9A84C" strokeWidth="1"
              transform={`rotate(${a} 60 60)`} />
          ))}
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Pre-headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div style={{ width: '40px', height: '1px', background: 'linear-gradient(to right, transparent, #C9A84C)' }} />
          <span style={{ fontFamily: 'Manrope', fontSize: '11px', letterSpacing: '0.4em', color: '#C9A84C', fontWeight: 600 }}>
            ПРЕМІУМ БАРБЕР СТУДІО · КИЇВ
          </span>
          <div style={{ width: '40px', height: '1px', background: 'linear-gradient(to left, transparent, #C9A84C)' }} />
        </motion.div>

        {/* Main headline */}
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 1, ease: [0.4, 0, 0.2, 1] }}
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(52px, 10vw, 120px)',
              lineHeight: 1.0,
              fontWeight: 700,
              color: '#F5F0E8',
              letterSpacing: '-0.02em',
            }}
          >
            Мистецтво
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.65, duration: 1, ease: [0.4, 0, 0.2, 1] }}
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(52px, 10vw, 120px)',
              lineHeight: 1.0,
              fontStyle: 'italic',
              fontWeight: 400,
              letterSpacing: '-0.02em',
            }}
            className="gold-shimmer"
          >
            Досконалого
          </motion.h1>
        </div>
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 1, ease: [0.4, 0, 0.2, 1] }}
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(52px, 10vw, 120px)',
              lineHeight: 1.0,
              fontWeight: 700,
              color: '#F5F0E8',
              letterSpacing: '-0.02em',
            }}
          >
            Стилю
          </motion.h1>
        </div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          style={{
            fontFamily: 'Manrope', fontSize: 'clamp(15px, 1.8vw, 18px)',
            color: 'rgba(154,149,137,0.9)', lineHeight: 1.7, maxWidth: '560px', margin: '32px auto',
            fontWeight: 300, letterSpacing: '0.02em',
          }}
        >
          Кожна стрижка — це витвір мистецтва. Понад 8 років досвіду трансформацій, 
          що підкреслюють вашу унікальність і впевненість.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative overflow-hidden px-10 py-4"
            style={{
              background: 'linear-gradient(135deg, #C9A84C 0%, #8B6914 100%)',
              fontFamily: 'Manrope', fontSize: '12px', letterSpacing: '0.25em', fontWeight: 700,
              color: '#080808', border: 'none', minWidth: '200px',
              transition: 'all 0.3s',
            }}
            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <span className="relative z-10">ЗАПИСАТИСЯ</span>
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: 'linear-gradient(135deg, #E8C97A 0%, #C9A84C 100%)' }} />
          </button>

          <button
            onClick={() => document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' })}
            className="group flex items-center gap-3 px-10 py-4"
            style={{
              background: 'transparent', border: '1px solid rgba(245,240,232,0.2)',
              fontFamily: 'Manrope', fontSize: '12px', letterSpacing: '0.25em', fontWeight: 600,
              color: '#F5F0E8', minWidth: '200px', transition: 'all 0.3s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.5)'; e.currentTarget.style.color = '#C9A84C'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(245,240,232,0.2)'; e.currentTarget.style.color = '#F5F0E8'; }}
          >
            ПЕРЕГЛЯНУТИ РОБОТИ
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="group-hover:translate-x-1 transition-transform duration-300">
              <path d="M1 7h12M7 1l6 6-6 6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="flex items-center justify-center gap-12 mt-20"
        >
          {[
            { value: '8+', label: 'Років досвіду' },
            { value: '2K+', label: 'Задоволених клієнтів' },
            { value: '15+', label: 'Нагород' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="gold-text" style={{ fontFamily: 'Playfair Display, serif', fontSize: '32px', fontWeight: 700 }}>
                {stat.value}
              </div>
              <div style={{ fontFamily: 'Manrope', fontSize: '11px', color: 'rgba(154,149,137,0.7)', letterSpacing: '0.15em', marginTop: '4px' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span style={{ fontFamily: 'Manrope', fontSize: '10px', letterSpacing: '0.3em', color: 'rgba(154,149,137,0.5)' }}>SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, rgba(201,168,76,0.6), transparent)' }}
        />
      </motion.div>
    </section>
  );
}
