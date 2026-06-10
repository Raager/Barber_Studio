import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const steps = [[300,38],[700,70],[1100,92],[1500,100]];
    const timers = steps.map(([ms, val]) => setTimeout(() => setProgress(val), ms));
    const finish = setTimeout(() => { setDone(true); setTimeout(onComplete, 600); }, 1900);
    return () => { timers.forEach(clearTimeout); clearTimeout(finish); };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div exit={{ opacity: 0 }} transition={{ duration: 0.55 }}
          style={{ position: 'fixed', inset: 0, zIndex: 99999, background: '#080808', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          {/* Glow */}
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 360, height: 360, borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />

          <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.55 }}
            style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
            <svg width="72" height="72" viewBox="0 0 72 72" fill="none" style={{ flexShrink: 0 }}>
              <circle cx="36" cy="36" r="34" stroke="url(#lg1)" strokeWidth="0.8" strokeDasharray="4 3" />
              <text x="36" y="48" textAnchor="middle" fill="url(#lg2)"
                style={{ fontFamily: "'Playfair Display',serif", fontSize: 34, fontStyle: 'italic', fontWeight: 700 }}>A</text>
              <defs>
                <linearGradient id="lg1" x1="0" y1="0" x2="72" y2="72">
                  <stop offset="0%" stopColor="#8B6914"/><stop offset="50%" stopColor="#E8C97A"/><stop offset="100%" stopColor="#C9A84C"/>
                </linearGradient>
                <linearGradient id="lg2" x1="0" y1="0" x2="72" y2="72">
                  <stop offset="0%" stopColor="#C9A84C"/><stop offset="100%" stopColor="#E8C97A"/>
                </linearGradient>
              </defs>
            </svg>
            <p className="gold-shimmer" style={{ fontFamily: 'Manrope,sans-serif', fontSize: 10, letterSpacing: '0.4em', fontWeight: 600 }}>
              ARTISTRY STUDIO
            </p>
          </motion.div>

          {/* Progress */}
          <div style={{ position: 'absolute', bottom: 48, left: '50%', transform: 'translateX(-50%)', width: 160 }}>
            <div style={{ width: '100%', height: 1, background: 'rgba(255,255,255,0.08)', marginBottom: 8 }}>
              <motion.div animate={{ width: `${progress}%` }} transition={{ duration: 0.4, ease: 'easeOut' }}
                style={{ height: '100%', background: 'linear-gradient(90deg,#8B6914,#E8C97A)' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: 'Manrope,sans-serif', fontSize: 9, color: 'rgba(154,149,137,0.5)', letterSpacing: '0.22em' }}>ЗАВАНТАЖЕННЯ</span>
              <span style={{ fontFamily: 'Manrope,sans-serif', fontSize: 9, color: '#C9A84C', letterSpacing: '0.1em' }}>{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
