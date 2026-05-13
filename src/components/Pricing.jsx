import { motion } from 'framer-motion';
import { useState } from 'react';

const plans = [
  {
    name: 'Essential',
    nameUa: 'Базовий',
    price: '350',
    desc: 'Ідеальний вибір для першого знайомства зі студією',
    features: [
      { text: 'Чоловіча стрижка', included: true },
      { text: 'Укладка після стрижки', included: true },
      { text: 'Консультація по стилю', included: true },
      { text: 'Оформлення бороди', included: false },
      { text: 'Преміум-продукти', included: false },
      { text: 'Пріоритетний запис', included: false },
    ],
    cta: 'Обрати план',
    popular: false,
  },
  {
    name: 'Signature',
    nameUa: 'Підпис',
    price: '650',
    desc: 'Найпопулярніший вибір для тих, хто цінує повний сервіс',
    features: [
      { text: 'Чоловіча стрижка', included: true },
      { text: 'Укладка після стрижки', included: true },
      { text: 'Консультація по стилю', included: true },
      { text: 'Оформлення бороди', included: true },
      { text: 'Преміум-продукти', included: true },
      { text: 'Пріоритетний запис', included: false },
    ],
    cta: 'Найпопулярніше',
    popular: true,
  },
  {
    name: 'Prestige',
    nameUa: 'Престиж',
    price: '1200',
    desc: 'Ексклюзивний VIP-досвід без компромісів',
    features: [
      { text: 'Чоловіча стрижка', included: true },
      { text: 'Укладка після стрижки', included: true },
      { text: 'Консультація по стилю', included: true },
      { text: 'Оформлення бороди', included: true },
      { text: 'Преміум-продукти', included: true },
      { text: 'Пріоритетний запис', included: true },
    ],
    cta: 'VIP досвід',
    popular: false,
  },
];

const PricingCard = ({ plan, index }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        padding: plan.popular ? '48px 36px' : '40px 32px',
        background: plan.popular
          ? 'linear-gradient(135deg, rgba(201,168,76,0.1) 0%, rgba(139,105,20,0.05) 100%)'
          : hovered ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.015)',
        border: plan.popular
          ? '1px solid rgba(201,168,76,0.4)'
          : `1px solid ${hovered ? 'rgba(201,168,76,0.2)' : 'rgba(201,168,76,0.08)'}`,
        transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)',
        transform: plan.popular ? 'scale(1.04)' : hovered ? 'translateY(-4px)' : 'none',
        boxShadow: plan.popular ? '0 0 60px rgba(201,168,76,0.12), 0 0 120px rgba(201,168,76,0.05)' : hovered ? '0 20px 60px rgba(0,0,0,0.3)' : 'none',
        cursor: 'none',
        zIndex: plan.popular ? 2 : 1,
      }}
    >
      {/* Popular badge */}
      {plan.popular && (
        <div style={{
          position: 'absolute', top: '-1px', left: '50%', transform: 'translateX(-50%)',
          padding: '5px 20px',
          background: 'linear-gradient(135deg, #C9A84C, #8B6914)',
          fontFamily: 'Manrope', fontSize: '9px', letterSpacing: '0.3em',
          color: '#080808', fontWeight: 700, whiteSpace: 'nowrap',
        }}>
          НАЙПОПУЛЯРНІШЕ
        </div>
      )}

      {/* Top glow for popular */}
      {plan.popular && (
        <div style={{ position: 'absolute', top: 0, left: '20%', right: '20%', height: '1px', background: 'linear-gradient(90deg, transparent, #C9A84C, transparent)' }} />
      )}

      {/* Plan name */}
      <div style={{ marginBottom: '24px' }}>
        <div style={{ fontFamily: 'Manrope', fontSize: '10px', letterSpacing: '0.35em', color: plan.popular ? '#C9A84C' : 'rgba(154,149,137,0.6)', fontWeight: 600, marginBottom: '6px' }}>
          {plan.name.toUpperCase()}
        </div>
        <div style={{ fontFamily: 'Playfair Display, serif', fontSize: '28px', color: '#F5F0E8', fontWeight: 600 }}>
          {plan.nameUa}
        </div>
      </div>

      {/* Price */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '4px', marginBottom: '12px' }}>
        <span style={{ fontFamily: 'Manrope', fontSize: '16px', color: '#C9A84C', marginTop: '10px', fontWeight: 600 }}>₴</span>
        <span className={plan.popular ? 'gold-text' : ''} style={{ fontFamily: 'Playfair Display, serif', fontSize: '56px', fontWeight: 700, lineHeight: 1, color: plan.popular ? undefined : '#F5F0E8' }}>
          {plan.price}
        </span>
      </div>
      <div style={{ fontFamily: 'Manrope', fontSize: '11px', color: 'rgba(154,149,137,0.5)', letterSpacing: '0.1em', marginBottom: '24px' }}>
        ЗА СЕСІЮ
      </div>

      {/* Divider */}
      <div style={{ height: '1px', background: plan.popular ? 'rgba(201,168,76,0.2)' : 'rgba(255,255,255,0.06)', marginBottom: '24px' }} />

      <p style={{ fontFamily: 'Manrope', fontSize: '13px', color: 'rgba(154,149,137,0.8)', lineHeight: 1.6, marginBottom: '28px', fontWeight: 300 }}>
        {plan.desc}
      </p>

      {/* Features */}
      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '36px' }}>
        {plan.features.map((f, i) => (
          <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', opacity: f.included ? 1 : 0.35 }}>
            <div style={{
              width: '18px', height: '18px', borderRadius: '50%',
              background: f.included ? (plan.popular ? 'rgba(201,168,76,0.15)' : 'rgba(255,255,255,0.05)') : 'transparent',
              border: `1px solid ${f.included ? (plan.popular ? 'rgba(201,168,76,0.4)' : 'rgba(255,255,255,0.15)') : 'rgba(255,255,255,0.08)'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
            }}>
              {f.included && (
                <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                  <path d="M1 4l2 2 4-4" stroke={plan.popular ? '#C9A84C' : '#F5F0E8'} strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              )}
              {!f.included && (
                <svg width="6" height="6" viewBox="0 0 6 6" fill="none">
                  <path d="M1 1l4 4M5 1L1 5" stroke="rgba(255,255,255,0.3)" strokeWidth="1" strokeLinecap="round" />
                </svg>
              )}
            </div>
            <span style={{ fontFamily: 'Manrope', fontSize: '13px', color: f.included ? (plan.popular ? '#F5F0E8' : 'rgba(245,240,232,0.8)') : 'rgba(154,149,137,0.4)' }}>
              {f.text}
            </span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button
        onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
        style={{
          width: '100%', padding: '14px',
          background: plan.popular ? 'linear-gradient(135deg, #C9A84C 0%, #8B6914 100%)' : 'transparent',
          border: plan.popular ? 'none' : '1px solid rgba(201,168,76,0.3)',
          fontFamily: 'Manrope', fontSize: '12px', letterSpacing: '0.2em', fontWeight: 700,
          color: plan.popular ? '#080808' : '#C9A84C',
          transition: 'all 0.3s', cursor: 'none',
        }}
        onMouseEnter={e => {
          if (!plan.popular) { e.currentTarget.style.background = 'rgba(201,168,76,0.1)'; e.currentTarget.style.borderColor = 'rgba(201,168,76,0.6)'; }
          else e.currentTarget.style.background = 'linear-gradient(135deg, #E8C97A 0%, #C9A84C 100%)';
        }}
        onMouseLeave={e => {
          if (!plan.popular) { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(201,168,76,0.3)'; }
          else e.currentTarget.style.background = 'linear-gradient(135deg, #C9A84C 0%, #8B6914 100%)';
        }}
      >
        {plan.cta.toUpperCase()}
      </button>
    </motion.div>
  );
};

export default function Pricing() {
  return (
    <section id="pricing" style={{ padding: 'clamp(80px, 10vw, 140px) 0', background: '#080808', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(201,168,76,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.02) 1px, transparent 1px)', backgroundSize: '80px 80px', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 clamp(24px, 5vw, 60px)', position: 'relative' }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} style={{ textAlign: 'center', marginBottom: '72px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{ width: '40px', height: '1px', background: 'linear-gradient(to right, transparent, #C9A84C)' }} />
            <span style={{ fontFamily: 'Manrope', fontSize: '10px', letterSpacing: '0.4em', color: '#C9A84C', fontWeight: 600 }}>ЦІНИ</span>
            <div style={{ width: '40px', height: '1px', background: 'linear-gradient(to left, transparent, #C9A84C)' }} />
          </div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 700, color: '#F5F0E8', lineHeight: 1.1 }}>
            Прозорі <em style={{ fontStyle: 'italic', fontWeight: 400 }}>Тарифи</em>
          </h2>
          <p style={{ fontFamily: 'Manrope', fontSize: '15px', color: 'rgba(154,149,137,0.7)', maxWidth: '440px', margin: '20px auto 0', lineHeight: 1.7, fontWeight: 300 }}>
            Жодних прихованих платежів — лише чесна якість за справедливу ціну
          </p>
        </motion.div>

        {/* Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', alignItems: 'start' }}>
          {plans.map((plan, i) => <PricingCard key={i} plan={plan} index={i} />)}
        </div>

        {/* Note */}
        <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.5 }}
          style={{ textAlign: 'center', marginTop: '48px', fontFamily: 'Manrope', fontSize: '12px', color: 'rgba(154,149,137,0.5)', letterSpacing: '0.1em' }}>
          * Ціни вказані в гривнях. Вартість може змінюватися залежно від складності роботи.
        </motion.p>
      </div>
    </section>
  );
}
