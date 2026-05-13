import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

const testimonials = [
  {
    name: 'Олексій Мороз',
    role: 'Підприємець',
    text: 'Андрій — це не просто барбер, це художник. Вже 3 роки ходжу тільки до нього. Кожного разу виходжу з абсолютно новим рівнем впевненості. Рекомендую всім, хто цінує якість.',
    rating: 5,
    initials: 'ОМ',
  },
  {
    name: 'Дмитро Савченко',
    role: 'IT-директор',
    text: 'Знайшов Андрія через Instagram і не пошкодував. Він зрозумів що мені потрібно буквально з пів слова. Стрижка ідеальна, атмосфера студії преміальна. Це інший рівень сервісу.',
    rating: 5,
    initials: 'ДС',
  },
  {
    name: 'Максим Власенко',
    role: 'Фотограф',
    text: 'Як людина, яка працює у fashion-індустрії, я дуже вимогливий до зовнішнього вигляду. Андрій — єдиний, кому я довіряю свою стрижку. Технічно бездоганно, естетично — шедевр.',
    rating: 5,
    initials: 'МВ',
  },
  {
    name: 'Роман Петренко',
    role: 'Архітектор',
    text: 'Прийшов перший раз без особливих очікувань — вийшов з абсолютно новим образом. Андрій запропонував стиль, про який я сам не думав, і він ідеально пасує. Тепер постійний клієнт.',
    rating: 5,
    initials: 'РП',
  },
];

const Stars = ({ count }) => (
  <div style={{ display: 'flex', gap: '4px' }}>
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M7 1l1.5 3.1 3.5.5-2.5 2.4.6 3.4L7 8.9 3.9 10.4l.6-3.4L2 4.6l3.5-.5L7 1z" fill="#C9A84C" />
      </svg>
    ))}
  </div>
);

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [dir, setDir] = useState(1);

  useEffect(() => {
    const t = setInterval(() => {
      setDir(1);
      setActive(a => (a + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(t);
  }, []);

  const goTo = (i) => {
    setDir(i > active ? 1 : -1);
    setActive(i);
  };

  const variants = {
    enter: (d) => ({ opacity: 0, x: d * 60, scale: 0.97 }),
    center: { opacity: 1, x: 0, scale: 1 },
    exit: (d) => ({ opacity: 0, x: d * -60, scale: 0.97 }),
  };

  return (
    <section id="testimonials" style={{ padding: 'clamp(80px, 10vw, 140px) 0', background: '#0a0a0a', position: 'relative', overflow: 'hidden' }}>
      {/* BG decoration */}
      <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: '700px', height: '500px', background: 'radial-gradient(ellipse, rgba(201,168,76,0.04) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 clamp(24px, 5vw, 60px)' }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} style={{ textAlign: 'center', marginBottom: '64px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{ width: '40px', height: '1px', background: 'linear-gradient(to right, transparent, #C9A84C)' }} />
            <span style={{ fontFamily: 'Manrope', fontSize: '10px', letterSpacing: '0.4em', color: '#C9A84C', fontWeight: 600 }}>ВІДГУКИ</span>
            <div style={{ width: '40px', height: '1px', background: 'linear-gradient(to left, transparent, #C9A84C)' }} />
          </div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 700, color: '#F5F0E8', lineHeight: 1.1 }}>
            Що кажуть <em style={{ fontStyle: 'italic', fontWeight: 400 }}>Клієнти</em>
          </h2>
        </motion.div>

        {/* Slider */}
        <div style={{ position: 'relative', minHeight: '300px' }}>
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={active}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
              style={{
                background: 'rgba(255,255,255,0.025)',
                backdropFilter: 'blur(30px)',
                border: '1px solid rgba(201,168,76,0.15)',
                padding: 'clamp(32px, 5vw, 56px)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Top glow line */}
              <div style={{ position: 'absolute', top: 0, left: '10%', right: '10%', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)' }} />

              {/* Quote mark */}
              <div style={{ position: 'absolute', top: '24px', right: '32px', fontFamily: 'Playfair Display, serif', fontSize: '100px', color: 'rgba(201,168,76,0.06)', lineHeight: 1, userSelect: 'none' }}>
                "
              </div>

              <div style={{ display: 'flex', gap: '32px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                {/* Avatar */}
                <div style={{ flexShrink: 0 }}>
                  <div style={{
                    width: '64px', height: '64px', borderRadius: '50%',
                    background: 'linear-gradient(135deg, #C9A84C, #8B6914)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'Playfair Display, serif', fontSize: '20px', color: '#080808', fontWeight: 700,
                  }}>
                    {testimonials[active].initials}
                  </div>
                </div>

                <div style={{ flex: 1, minWidth: '200px' }}>
                  <Stars count={testimonials[active].rating} />
                  <p style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(16px, 2vw, 22px)', color: '#F5F0E8', lineHeight: 1.7, fontStyle: 'italic', fontWeight: 400, margin: '20px 0 28px' }}>
                    "{testimonials[active].text}"
                  </p>
                  <div>
                    <div style={{ fontFamily: 'Manrope', fontSize: '15px', color: '#F5F0E8', fontWeight: 600 }}>
                      {testimonials[active].name}
                    </div>
                    <div style={{ fontFamily: 'Manrope', fontSize: '12px', color: '#C9A84C', letterSpacing: '0.1em', marginTop: '4px' }}>
                      {testimonials[active].role}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom glow */}
              <div style={{ position: 'absolute', bottom: 0, left: '10%', right: '10%', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.15), transparent)' }} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots + nav */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginTop: '40px' }}>
          <button onClick={() => goTo((active - 1 + testimonials.length) % testimonials.length)}
            style={{ width: '36px', height: '36px', border: '1px solid rgba(201,168,76,0.25)', background: 'transparent', color: '#C9A84C', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(201,168,76,0.1)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M8 2L4 6l4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>
          </button>

          {testimonials.map((_, i) => (
            <button key={i} onClick={() => goTo(i)}
              style={{
                width: i === active ? '28px' : '6px', height: '6px', borderRadius: '3px',
                background: i === active ? '#C9A84C' : 'rgba(201,168,76,0.25)',
                border: 'none', transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)',
              }}
            />
          ))}

          <button onClick={() => goTo((active + 1) % testimonials.length)}
            style={{ width: '36px', height: '36px', border: '1px solid rgba(201,168,76,0.25)', background: 'transparent', color: '#C9A84C', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s' }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(201,168,76,0.1)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M4 2l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /></svg>
          </button>
        </div>

        {/* Rating summary */}
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginTop: '48px' }}>
          <div style={{ textAlign: 'center' }}>
            <div className="gold-text" style={{ fontFamily: 'Playfair Display, serif', fontSize: '48px', fontWeight: 700 }}>5.0</div>
            <Stars count={5} />
            <div style={{ fontFamily: 'Manrope', fontSize: '11px', color: 'rgba(154,149,137,0.6)', letterSpacing: '0.15em', marginTop: '8px' }}>
              200+ ВІДГУКІВ · GOOGLE & INSTAGRAM
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
