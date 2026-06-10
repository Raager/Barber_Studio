import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from '../hooks/useInView';

const REVIEWS = [
  { name:'Олексій Мороз',    role:'Підприємець', text:'Андрій — це не просто барбер, це художник. Вже 3 роки ходжу тільки до нього. Виходжу з новим рівнем впевненості. Рекомендую всім, хто цінує якість.', init:'ОМ' },
  { name:'Дмитро Савченко',  role:'IT-директор', text:'Знайшов через Instagram і не пошкодував. Зрозумів мене буквально з пів слова. Стрижка ідеальна, атмосфера студії преміальна. Зовсім інший рівень сервісу.', init:'ДС' },
  { name:'Максим Власенко',  role:'Фотограф',    text:'Як людина, що працює у fashion-індустрії, я дуже вимогливий. Андрій — єдиний, кому довіряю свою стрижку. Технічно бездоганно, естетично — шедевр.', init:'МВ' },
  { name:'Роман Петренко',   role:'Архітектор',  text:'Прийшов без очікувань — вийшов з абсолютно новим образом. Запропонував стиль, про який я не думав, і він ідеально пасує. Тепер постійний клієнт.', init:'РП' },
];

const Stars = () => (
  <div style={{ display:'flex', gap:3 }}>
    {[...Array(5)].map((_, i) => (
      <svg key={i} width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
        <path d="M6.5 1l1.4 2.9 3.2.5-2.3 2.2.5 3.1-2.8-1.4-2.8 1.4.5-3.1L2 4.4l3.2-.5L6.5 1z" fill="#C9A84C"/>
      </svg>
    ))}
  </div>
);

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);
  const [ref, vis] = useInView();

  const go = useCallback((i) => {
    setDir(i > active ? 1 : -1);
    setActive(i);
  }, [active]);

  useEffect(() => {
    const t = setInterval(() => { setDir(1); setActive(a => (a + 1) % REVIEWS.length); }, 5500);
    return () => clearInterval(t);
  }, []);

  const V = {
    enter:  d => ({ opacity:0, x: d * 50, scale:0.97 }),
    center:   { opacity:1, x:0, scale:1 },
    exit:   d => ({ opacity:0, x: d * -50, scale:0.97 }),
  };

  return (
    <section id="testimonials" className="section-pad" style={{ background:'#0a0a0a', position:'relative' }}>
      <div style={{ position:'absolute', top:'50%', left:'50%', transform:'translate(-50%,-50%)', width:'min(700px,90vw)', height:400, background:'radial-gradient(ellipse, rgba(201,168,76,0.04) 0%, transparent 70%)', pointerEvents:'none' }} />
      <div className="container" style={{ maxWidth:960 }}>
        <div ref={ref} style={{ textAlign:'center', marginBottom:'clamp(36px,5vw,56px)', opacity:vis?1:0, transform:vis?'none':'translateY(24px)', transition:'opacity 0.7s, transform 0.7s' }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:10, marginBottom:14 }}>
            <div style={{ width:32, height:1, background:'linear-gradient(to right, transparent, #C9A84C)' }} />
            <span style={{ fontFamily:'Manrope,sans-serif', fontSize:10, letterSpacing:'0.38em', color:'#C9A84C', fontWeight:600 }}>ВІДГУКИ</span>
            <div style={{ width:32, height:1, background:'linear-gradient(to left, transparent, #C9A84C)' }} />
          </div>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(32px,5vw,60px)', fontWeight:700, color:'#F5F0E8', lineHeight:1.1 }}>
            Що кажуть <em style={{ fontStyle:'italic', fontWeight:400 }}>Клієнти</em>
          </h2>
        </div>

        {/* Slider */}
        <div style={{ position:'relative', minHeight:'clamp(200px,30vw,280px)' }}>
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div key={active} custom={dir} variants={V} initial="enter" animate="center" exit="exit"
              transition={{ duration:0.45, ease:[0.4,0,0.2,1] }}
              style={{ background:'rgba(255,255,255,0.025)', backdropFilter:'blur(24px)', WebkitBackdropFilter:'blur(24px)', border:'1px solid rgba(201,168,76,0.14)', padding:'clamp(24px,4vw,52px)', position:'relative', overflow:'hidden' }}>
              <div style={{ position:'absolute', top:0, left:'10%', right:'10%', height:1, background:'linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)' }} />
              <div style={{ position:'absolute', top:20, right:'clamp(16px,3vw,28px)', fontFamily:"'Playfair Display',serif", fontSize:'clamp(60px,12vw,96px)', color:'rgba(201,168,76,0.055)', lineHeight:1, userSelect:'none', pointerEvents:'none' }}>"</div>

              <div style={{ display:'flex', gap:'clamp(16px,3vw,28px)', alignItems:'flex-start', flexWrap:'wrap' }}>
                {/* Avatar */}
                <div style={{ width:'clamp(48px,7vw,60px)', height:'clamp(48px,7vw,60px)', borderRadius:'50%', background:'linear-gradient(135deg,#C9A84C,#8B6914)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Playfair Display',serif", fontSize:'clamp(16px,2.5vw,20px)', color:'#080808', fontWeight:700, flexShrink:0 }}>
                  {REVIEWS[active].init}
                </div>
                <div style={{ flex:1, minWidth:200 }}>
                  <Stars />
                  <p style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(15px,2vw,20px)', color:'#F5F0E8', lineHeight:1.7, fontStyle:'italic', margin:'clamp(12px,2vw,20px) 0 clamp(16px,2.5vw,24px)' }}>
                    "{REVIEWS[active].text}"
                  </p>
                  <div style={{ fontFamily:'Manrope,sans-serif', fontSize:14, color:'#F5F0E8', fontWeight:600 }}>{REVIEWS[active].name}</div>
                  <div style={{ fontFamily:'Manrope,sans-serif', fontSize:11, color:'#C9A84C', letterSpacing:'0.1em', marginTop:3 }}>{REVIEWS[active].role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Controls */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:14, marginTop:32 }}>
          <NavBtn dir="prev" onClick={() => go((active - 1 + REVIEWS.length) % REVIEWS.length)} />
          {REVIEWS.map((_, i) => (
            <button key={i} onClick={() => go(i)} aria-label={`Відгук ${i+1}`}
              style={{ width:i===active?26:6, height:6, borderRadius:3, background:i===active?'#C9A84C':'rgba(201,168,76,0.24)', border:'none', cursor:'pointer', transition:'all 0.35s', padding:0 }} />
          ))}
          <NavBtn dir="next" onClick={() => go((active + 1) % REVIEWS.length)} />
        </div>

        {/* Rating */}
        <div style={{ textAlign:'center', marginTop:'clamp(28px,4vw,44px)' }}>
          <div className="gold-text" style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(36px,6vw,48px)', fontWeight:700 }}>5.0</div>
          <Stars />
          <div style={{ fontFamily:'Manrope,sans-serif', fontSize:10, color:'rgba(154,149,137,0.5)', letterSpacing:'0.15em', marginTop:8 }}>200+ ВІДГУКІВ · GOOGLE & INSTAGRAM</div>
        </div>
      </div>
    </section>
  );
}

function NavBtn({ dir, onClick }) {
  return (
    <button onClick={onClick} aria-label={dir === 'prev' ? 'Попередній' : 'Наступний'}
      style={{ width:34, height:34, border:'1px solid rgba(201,168,76,0.24)', background:'transparent', color:'#C9A84C', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', transition:'all 0.25s', flexShrink:0 }}
      onMouseEnter={e => e.currentTarget.style.background='rgba(201,168,76,0.09)'}
      onMouseLeave={e => e.currentTarget.style.background='transparent'}>
      <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
        {dir === 'prev'
          ? <path d="M7.5 1.5L3.5 5.5l4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>
          : <path d="M3.5 1.5l4 4-4 4"   stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/>}
      </svg>
    </button>
  );
}
