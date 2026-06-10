import { motion } from 'framer-motion';
import { useMemo } from 'react';

const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 7.3 + 5) % 100}%`,
  width: `${(i % 3) + 1.5}px`,
  height: `${(i % 3) + 1.5}px`,
  background: i % 2 === 0 ? '#C9A84C' : '#E8C97A',
  animationDuration: `${12 + (i * 1.7)}s`,
  animationDelay: `${(i * 0.9) % 8}s`,
  opacity: 0.25 + (i % 4) * 0.1,
}));

const FI = { initial: { y: 80, opacity: 0 }, animate: { y: 0, opacity: 1 } };

export default function Hero() {
  return (
    <section id="hero" style={{ minHeight: '100svh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'clamp(90px,12vw,140px) clamp(20px,5vw,64px) 60px' }}>
      {/* Grid bg */}
      <div className="grid-bg" style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} />

      {/* Radial glow */}
      <div style={{ position:'absolute', top:'18%', left:'50%', transform:'translateX(-50%)', width:'min(700px,90vw)', height:'min(500px,60vw)', background:'radial-gradient(ellipse, rgba(201,168,76,0.07) 0%, transparent 68%)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:0, left:0, right:0, height:'35%', background:'linear-gradient(to top, #080808 0%, transparent 100%)', pointerEvents:'none' }} />

      {/* Vertical accent lines — hidden on mobile */}
      <div style={{ position:'absolute', top:'12%', left:'4%', width:1, height:'min(180px,20vw)', background:'linear-gradient(to bottom, transparent, rgba(201,168,76,0.25), transparent)' }} className="hidden-mobile" />
      <div style={{ position:'absolute', top:'12%', right:'4%', width:1, height:'min(180px,20vw)', background:'linear-gradient(to bottom, transparent, rgba(201,168,76,0.25), transparent)' }} className="hidden-mobile" />

      {/* Spinning ornament — hidden on mobile */}
      <div className="spin-slow hidden-mobile" style={{ position:'absolute', top:'8%', right:'6%', opacity:0.18 }}>
        <svg width="110" height="110" viewBox="0 0 110 110" fill="none" aria-hidden="true">
          <circle cx="55" cy="55" r="50" stroke="#C9A84C" strokeWidth="0.5" strokeDasharray="3 6"/>
          <circle cx="55" cy="55" r="40" stroke="#C9A84C" strokeWidth="0.3" strokeDasharray="1 4"/>
          {[0,45,90,135].map(a => <line key={a} x1="55" y1="5" x2="55" y2="16" stroke="#C9A84C" strokeWidth="1.1" transform={`rotate(${a} 55 55)`}/>)}
        </svg>
      </div>

      {/* Particles — reduced on mobile via CSS */}
      {PARTICLES.map((p, i) => <div key={i} className="particle" style={p} />)}

      <div style={{ position:'relative', zIndex:2, width:'100%', maxWidth:920, textAlign:'center' }}>
        {/* Badge */}
        <motion.div {...FI} animate={{ y:0, opacity:1 }} transition={{ delay:0.25, duration:0.7 }}
          style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:12, marginBottom:'clamp(20px,3vw,32px)' }}>
          <div style={{ width:32, height:1, background:'linear-gradient(to right, transparent, #C9A84C)' }} />
          <span style={{ fontFamily:'Manrope,sans-serif', fontSize:10, letterSpacing:'0.38em', color:'#C9A84C', fontWeight:600 }}>
            ПРЕМІУМ БАРБЕР СТУДІО · КИЇВ
          </span>
          <div style={{ width:32, height:1, background:'linear-gradient(to left, transparent, #C9A84C)' }} />
        </motion.div>

        {/* Headline */}
        {['Мистецтво', 'Досконалого', 'Стилю'].map((word, i) => (
          <div key={word} style={{ overflow:'hidden' }}>
            <motion.h1 {...FI} transition={{ delay: 0.4 + i * 0.13, duration: 0.9, ease: [0.4,0,0.2,1] }}
              className={i === 1 ? 'gold-shimmer' : ''}
              style={{
                fontFamily:"'Playfair Display',serif",
                fontSize:'clamp(44px,10vw,110px)',
                lineHeight: 1.0,
                fontWeight: i === 1 ? 400 : 700,
                fontStyle: i === 1 ? 'italic' : 'normal',
                color: i === 1 ? undefined : '#F5F0E8',
                letterSpacing:'-0.02em',
              }}>{word}</motion.h1>
          </div>
        ))}

        {/* Subtitle */}
        <motion.p initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.9, duration:0.7 }}
          style={{ fontFamily:'Manrope,sans-serif', fontSize:'clamp(14px,1.8vw,17px)', color:'rgba(154,149,137,0.85)', lineHeight:1.75, maxWidth:520, margin:'clamp(20px,3vw,28px) auto', fontWeight:300 }}>
          Кожна стрижка — це витвір мистецтва. Понад 8 років досвіду трансформацій, що підкреслюють вашу унікальність.
        </motion.p>

        {/* CTAs */}
        <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:1.05, duration:0.7 }}
          style={{ display:'flex', flexWrap:'wrap', gap:12, justifyContent:'center', marginTop:'clamp(16px,3vw,28px)' }}>
          <button onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior:'smooth' })}
            style={{ background:'linear-gradient(135deg,#C9A84C,#8B6914)', border:'none', padding:'clamp(12px,1.5vw,15px) clamp(24px,4vw,40px)', fontFamily:'Manrope,sans-serif', fontSize:11, letterSpacing:'0.22em', fontWeight:700, color:'#080808', cursor:'pointer', transition:'all 0.25s', minWidth:180 }}
            onMouseEnter={e => { e.currentTarget.style.background='linear-gradient(135deg,#E8C97A,#C9A84C)'; e.currentTarget.style.transform='translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.background='linear-gradient(135deg,#C9A84C,#8B6914)'; e.currentTarget.style.transform='translateY(0)'; }}>
            ЗАПИСАТИСЯ
          </button>
          <button onClick={() => document.querySelector('#portfolio')?.scrollIntoView({ behavior:'smooth' })}
            style={{ background:'transparent', border:'1px solid rgba(245,240,232,0.2)', padding:'clamp(12px,1.5vw,15px) clamp(24px,4vw,40px)', fontFamily:'Manrope,sans-serif', fontSize:11, letterSpacing:'0.22em', fontWeight:600, color:'#F5F0E8', cursor:'pointer', transition:'all 0.25s', minWidth:180, display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}
            onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(201,168,76,0.5)'; e.currentTarget.style.color='#C9A84C'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(245,240,232,0.2)'; e.currentTarget.style.color='#F5F0E8'; }}>
            ПЕРЕГЛЯНУТИ РОБОТИ
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true"><path d="M1 6.5h11M6.5 1l5.5 5.5-5.5 5.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1.35, duration:0.7 }}
          style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', gap:'clamp(24px,5vw,56px)', marginTop:'clamp(36px,6vw,60px)' }}>
          {[['8+','Років досвіду'],['2K+','Клієнтів'],['15+','Нагород']].map(([v,l]) => (
            <div key={l} style={{ textAlign:'center' }}>
              <div className="gold-text" style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(24px,4vw,32px)', fontWeight:700 }}>{v}</div>
              <div style={{ fontFamily:'Manrope,sans-serif', fontSize:10, color:'rgba(154,149,137,0.65)', letterSpacing:'0.15em', marginTop:3 }}>{l.toUpperCase()}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:1.7, duration:0.7 }}
        style={{ position:'absolute', bottom:'clamp(16px,3vw,28px)', left:'50%', transform:'translateX(-50%)', display:'flex', flexDirection:'column', alignItems:'center', gap:6 }}>
        <span style={{ fontFamily:'Manrope,sans-serif', fontSize:9, letterSpacing:'0.3em', color:'rgba(154,149,137,0.45)' }}>SCROLL</span>
        <div className="bob" style={{ width:1, height:36, background:'linear-gradient(to bottom, rgba(201,168,76,0.55), transparent)' }} />
      </motion.div>

      <style>{`.hidden-mobile { } @media(max-width:768px){ .hidden-mobile{display:none!important} }`}</style>
    </section>
  );
}
