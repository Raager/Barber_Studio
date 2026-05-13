import { motion } from 'framer-motion';
import { useState } from 'react';

const services = [
  {
    icon: '✂',
    title: 'Стрижки',
    desc: 'Авторські чоловічі та жіночі стрижки, класичні та сучасні техніки. Кожна деталь продумана до досконалості.',
    features: ['Консультація', 'Фінальний укладання', 'Стайлінг-продукти'],
    color: '#C9A84C',
  },
  {
    icon: '◈',
    title: 'Фарбування',
    desc: 'Преміальне фарбування волосся: одтінювання, балаяж, омбре та авторські техніки з використанням кращих матеріалів.',
    features: ['Аналіз структури', 'Індивідуальна формула', 'Маска для волосся'],
    color: '#E8C97A',
  },
  {
    icon: '〜',
    title: 'Укладка',
    desc: 'Повний стайлінг для будь-якого випадку — від повсякденного образу до весільних та вечірніх зачісок.',
    features: ['Event-стайлінг', 'Термозахист', 'Фіксація на весь день'],
    color: '#C9A84C',
  },
  {
    icon: '▲',
    title: 'Beard Trim',
    desc: 'Формування та догляд за бородою будь-якої довжини. Класичне гоління з гарячим рушником по традиції.',
    features: ['Оформлення контуру', 'Гаряче гоління', 'Зволожуючий крем'],
    color: '#E8C97A',
  },
  {
    icon: '◆',
    title: 'Premium Styling',
    desc: 'VIP-послуга "все включено" — повний преміум-догляд, індивідуальна консультація та ексклюзивний образ.',
    features: ['2 год. сесія', 'Преміум-продукти', 'Постійна підтримка'],
    color: '#C9A84C',
    featured: true,
  },
];

const ServiceCard = ({ service, index }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative', padding: '40px 32px',
        background: hovered ? 'rgba(201,168,76,0.04)' : 'rgba(255,255,255,0.02)',
        border: `1px solid ${hovered ? 'rgba(201,168,76,0.3)' : 'rgba(201,168,76,0.1)'}`,
        transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)',
        cursor: 'none',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: hovered ? '0 20px 60px rgba(201,168,76,0.08)' : 'none',
      }}
    >
      {/* Featured badge */}
      {service.featured && (
        <div style={{
          position: 'absolute', top: '-1px', right: '24px',
          padding: '4px 14px',
          background: 'linear-gradient(135deg, #C9A84C, #8B6914)',
          fontFamily: 'Manrope', fontSize: '9px', letterSpacing: '0.25em',
          color: '#080808', fontWeight: 700,
        }}>
          POPULAR
        </div>
      )}

      {/* Glow on hover */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
        background: `linear-gradient(90deg, transparent, ${service.color}, transparent)`,
        opacity: hovered ? 1 : 0, transition: 'opacity 0.4s',
      }} />

      {/* Icon */}
      <div style={{
        width: '52px', height: '52px', display: 'flex', alignItems: 'center', justifyContent: 'center',
        border: `1px solid ${service.color}30`,
        marginBottom: '24px',
        fontSize: '20px', color: service.color,
        background: `${service.color}08`,
        transition: 'all 0.3s',
        ...(hovered && { background: `${service.color}15`, borderColor: `${service.color}60` }),
      }}>
        {service.icon}
      </div>

      <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '24px', color: '#F5F0E8', fontWeight: 600, marginBottom: '12px' }}>
        {service.title}
      </h3>
      <p style={{ fontFamily: 'Manrope', fontSize: '14px', color: 'rgba(154,149,137,0.8)', lineHeight: 1.7, marginBottom: '24px', fontWeight: 300 }}>
        {service.desc}
      </p>

      {/* Features */}
      <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {service.features.map((f, i) => (
          <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: service.color, flexShrink: 0 }} />
            <span style={{ fontFamily: 'Manrope', fontSize: '12px', color: 'rgba(245,240,232,0.6)', letterSpacing: '0.05em' }}>
              {f}
            </span>
          </li>
        ))}
      </ul>

      {/* Arrow */}
      <div style={{
        marginTop: '32px', display: 'flex', alignItems: 'center', gap: '8px',
        opacity: hovered ? 1 : 0, transform: hovered ? 'translateX(0)' : 'translateX(-10px)',
        transition: 'all 0.3s',
      }}>
        <span style={{ fontFamily: 'Manrope', fontSize: '11px', color: service.color, letterSpacing: '0.15em', fontWeight: 600 }}>
          ДІЗНАТИСЬ БІЛЬШЕ
        </span>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M2 8h12M8 2l6 6-6 6" stroke={service.color} strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </div>
    </motion.div>
  );
};

export default function Services() {
  return (
    <section id="services" style={{ padding: 'clamp(80px, 10vw, 140px) 0', background: '#0a0a0a' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 clamp(24px, 5vw, 60px)' }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ textAlign: 'center', marginBottom: '72px' }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{ width: '40px', height: '1px', background: 'linear-gradient(to right, transparent, #C9A84C)' }} />
            <span style={{ fontFamily: 'Manrope', fontSize: '10px', letterSpacing: '0.4em', color: '#C9A84C', fontWeight: 600 }}>
              ПОСЛУГИ
            </span>
            <div style={{ width: '40px', height: '1px', background: 'linear-gradient(to left, transparent, #C9A84C)' }} />
          </div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 700, color: '#F5F0E8', lineHeight: 1.1 }}>
            Преміум <em style={{ fontStyle: 'italic', fontWeight: 400 }}>Послуги</em>
          </h2>
          <p style={{ fontFamily: 'Manrope', fontSize: '15px', color: 'rgba(154,149,137,0.7)', maxWidth: '480px', margin: '20px auto 0', lineHeight: 1.7, fontWeight: 300 }}>
            Від класичних до авангардних технік — ваш стиль у надійних руках
          </p>
        </motion.div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
          {services.map((s, i) => <ServiceCard key={i} service={s} index={i} />)}
        </div>
      </div>
    </section>
  );
}
