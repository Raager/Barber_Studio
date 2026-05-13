import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function Loader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const intervals = [
      setTimeout(() => setProgress(35), 300),
      setTimeout(() => setProgress(68), 700),
      setTimeout(() => setProgress(90), 1100),
      setTimeout(() => setProgress(100), 1500),
      setTimeout(() => { setDone(true); setTimeout(onComplete, 700); }, 1900),
    ];
    return () => intervals.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center"
          style={{ background: '#080808' }}
        >
          {/* Background glow */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div style={{
              width: '400px', height: '400px', borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)',
            }} />
          </div>

          {/* Logo mark */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="relative z-10 flex flex-col items-center gap-6"
          >
            {/* Monogram */}
            <div className="relative">
              <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                <circle cx="40" cy="40" r="38" stroke="url(#goldGrad)" strokeWidth="1" strokeDasharray="4 2" />
                <text x="40" y="52" textAnchor="middle" fill="url(#goldGrad2)"
                  style={{ fontFamily: 'Playfair Display, serif', fontSize: '36px', fontStyle: 'italic' }}>A</text>
                <defs>
                  <linearGradient id="goldGrad" x1="0" y1="0" x2="80" y2="80">
                    <stop offset="0%" stopColor="#8B6914" />
                    <stop offset="50%" stopColor="#E8C97A" />
                    <stop offset="100%" stopColor="#C9A84C" />
                  </linearGradient>
                  <linearGradient id="goldGrad2" x1="0" y1="0" x2="80" y2="80">
                    <stop offset="0%" stopColor="#C9A84C" />
                    <stop offset="100%" stopColor="#E8C97A" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <div className="text-center">
              <p className="gold-shimmer" style={{ fontFamily: 'Manrope', fontSize: '11px', letterSpacing: '0.4em', fontWeight: 600 }}>
                ARTISTRY STUDIO
              </p>
            </div>
          </motion.div>

          {/* Progress bar */}
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-48">
            <div className="w-full h-px bg-white/10 mb-3">
              <motion.div
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="h-full"
                style={{ background: 'linear-gradient(90deg, #8B6914, #E8C97A)' }}
              />
            </div>
            <div className="flex justify-between">
              <span style={{ fontFamily: 'Manrope', fontSize: '10px', color: 'rgba(154,149,137,0.6)', letterSpacing: '0.2em' }}>
                ЗАВАНТАЖЕННЯ
              </span>
              <motion.span animate={{ opacity: [1, 0.4, 1] }} transition={{ repeat: Infinity, duration: 1 }}
                style={{ fontFamily: 'Manrope', fontSize: '10px', color: '#C9A84C', letterSpacing: '0.1em' }}>
                {progress}%
              </motion.span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
