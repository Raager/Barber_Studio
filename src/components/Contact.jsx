import { motion } from 'framer-motion';
import { useState } from 'react';

const socials = [
  {
    name: 'Instagram',
    handle: '@andriy.barber',
    url: 'https://instagram.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'Telegram',
    handle: '@andriy_barber',
    url: 'https://t.me',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 5L2 12.5l7 1M21 5l-5 15-4-6.5M21 5L9 13.5m0 0L10 19l3-2.5" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    handle: '@andriy.cuts',
    url: 'https://tiktok.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.77 1.52V6.76a4.85 4.85 0 01-1-.07z" />
      </svg>
    ),
  },
  {
    name: 'Телефон',
    handle: '+38 (097) 123-45-67',
    url: 'tel:+380971234567',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-1z" />
      </svg>
    ),
  },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', service: '', message: '' });
  const [sent, setSent] = useState(false);
  const [focused, setFocused] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', phone: '', service: '', message: '' });
  };

  const inputStyle = (field) => ({
    width: '100%',
    padding: '14px 18px',
    background: focused === field ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.025)',
    border: `1px solid ${focused === field ? 'rgba(201,168,76,0.5)' : 'rgba(201,168,76,0.15)'}`,
    color: '#F5F0E8',
    fontFamily: 'Manrope',
    fontSize: '14px',
    outline: 'none',
    transition: 'all 0.3s',
    boxShadow: focused === field ? '0 0 20px rgba(201,168,76,0.08)' : 'none',
  });

  return (
    <section id="contact" style={{ padding: 'clamp(80px, 10vw, 140px) 0', background: '#0a0a0a', position: 'relative', overflow: 'hidden' }}>
      {/* BG glows */}
      <div style={{ position: 'absolute', top: '20%', left: '-10%', width: '400px', height: '400px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '10%', right: '-5%', width: '300px', height: '300px', borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,168,76,0.03) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 clamp(24px, 5vw, 60px)' }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} style={{ textAlign: 'center', marginBottom: '72px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{ width: '40px', height: '1px', background: 'linear-gradient(to right, transparent, #C9A84C)' }} />
            <span style={{ fontFamily: 'Manrope', fontSize: '10px', letterSpacing: '0.4em', color: '#C9A84C', fontWeight: 600 }}>КОНТАКТИ</span>
            <div style={{ width: '40px', height: '1px', background: 'linear-gradient(to left, transparent, #C9A84C)' }} />
          </div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 700, color: '#F5F0E8', lineHeight: 1.1 }}>
            Запишіться <em style={{ fontStyle: 'italic', fontWeight: 400 }}>Зараз</em>
          </h2>
          <p style={{ fontFamily: 'Manrope', fontSize: '15px', color: 'rgba(154,149,137,0.7)', maxWidth: '440px', margin: '20px auto 0', lineHeight: 1.7, fontWeight: 300 }}>
            Залиште заявку і я зв'яжусь з вами протягом 2 годин для підтвердження запису
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'clamp(40px, 6vw, 80px)', alignItems: 'start' }}>

          {/* Left: Info + Socials */}
          <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            {/* Address */}
            <div style={{ marginBottom: '48px' }}>
              <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '28px', color: '#F5F0E8', fontWeight: 600, marginBottom: '16px' }}>
                Де мене знайти
              </h3>
              <p style={{ fontFamily: 'Manrope', fontSize: '15px', color: 'rgba(154,149,137,0.8)', lineHeight: 1.7, fontWeight: 300 }}>
                вул. Хрещатик 22, студія 4<br />
                Київ, Україна 01001
              </p>
              <div style={{ marginTop: '16px', display: 'flex', gap: '8px', alignItems: 'center' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#C9A84C' }} />
                <span style={{ fontFamily: 'Manrope', fontSize: '12px', color: '#C9A84C', letterSpacing: '0.1em' }}>
                  Пн–Сб: 09:00–20:00
                </span>
              </div>
            </div>

            {/* Socials */}
            <div>
              <h3 style={{ fontFamily: 'Manrope', fontSize: '11px', letterSpacing: '0.3em', color: 'rgba(154,149,137,0.6)', fontWeight: 600, marginBottom: '24px' }}>
                СОЦІАЛЬНІ МЕРЕЖІ
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {socials.map((s, i) => (
                  <motion.a
                    key={i}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.2 }}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '16px',
                      padding: '14px 18px',
                      background: 'rgba(255,255,255,0.02)',
                      border: '1px solid rgba(201,168,76,0.1)',
                      textDecoration: 'none',
                      transition: 'all 0.3s',
                      color: 'rgba(154,149,137,0.7)',
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.background = 'rgba(201,168,76,0.06)';
                      e.currentTarget.style.borderColor = 'rgba(201,168,76,0.3)';
                      e.currentTarget.style.color = '#C9A84C';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                      e.currentTarget.style.borderColor = 'rgba(201,168,76,0.1)';
                      e.currentTarget.style.color = 'rgba(154,149,137,0.7)';
                    }}
                  >
                    <span style={{ color: 'inherit', transition: 'color 0.3s' }}>{s.icon}</span>
                    <div>
                      <div style={{ fontFamily: 'Manrope', fontSize: '11px', letterSpacing: '0.15em', color: 'inherit', fontWeight: 600 }}>
                        {s.name.toUpperCase()}
                      </div>
                      <div style={{ fontFamily: 'Manrope', fontSize: '13px', color: '#F5F0E8', marginTop: '2px' }}>
                        {s.handle}
                      </div>
                    </div>
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" style={{ marginLeft: 'auto', color: 'inherit' }}>
                      <path d="M2 10L10 2M10 2H4M10 2v6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <div style={{
              padding: '48px 40px',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(201,168,76,0.12)',
              position: 'relative',
            }}>
              {/* Top accent */}
              <div style={{ position: 'absolute', top: 0, left: '15%', right: '15%', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.5), transparent)' }} />

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{ textAlign: 'center', padding: '40px 0' }}
                >
                  <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M5 13l4 4L19 7" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '24px', color: '#F5F0E8', marginBottom: '12px' }}>Дякуємо!</h3>
                  <p style={{ fontFamily: 'Manrope', fontSize: '14px', color: 'rgba(154,149,137,0.7)', lineHeight: 1.6 }}>
                    Ваш запит отримано. Я зв'яжусь з вами протягом 2 годин.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3 style={{ fontFamily: 'Playfair Display, serif', fontSize: '24px', color: '#F5F0E8', marginBottom: '32px', fontWeight: 600 }}>
                    Залишити заявку
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                      <div>
                        <label style={{ fontFamily: 'Manrope', fontSize: '10px', letterSpacing: '0.2em', color: 'rgba(154,149,137,0.6)', display: 'block', marginBottom: '8px' }}>
                          ІМ'Я *
                        </label>
                        <input
                          required
                          value={form.name}
                          onChange={e => setForm({ ...form, name: e.target.value })}
                          onFocus={() => setFocused('name')}
                          onBlur={() => setFocused('')}
                          placeholder="Олексій"
                          style={inputStyle('name')}
                        />
                      </div>
                      <div>
                        <label style={{ fontFamily: 'Manrope', fontSize: '10px', letterSpacing: '0.2em', color: 'rgba(154,149,137,0.6)', display: 'block', marginBottom: '8px' }}>
                          ТЕЛЕФОН *
                        </label>
                        <input
                          required
                          value={form.phone}
                          onChange={e => setForm({ ...form, phone: e.target.value })}
                          onFocus={() => setFocused('phone')}
                          onBlur={() => setFocused('')}
                          placeholder="+38 (097) ..."
                          style={inputStyle('phone')}
                        />
                      </div>
                    </div>

                    <div>
                      <label style={{ fontFamily: 'Manrope', fontSize: '10px', letterSpacing: '0.2em', color: 'rgba(154,149,137,0.6)', display: 'block', marginBottom: '8px' }}>
                        ПОСЛУГА
                      </label>
                      <select
                        value={form.service}
                        onChange={e => setForm({ ...form, service: e.target.value })}
                        onFocus={() => setFocused('service')}
                        onBlur={() => setFocused('')}
                        style={{ ...inputStyle('service'), cursor: 'none' }}
                      >
                        <option value="" style={{ background: '#111' }}>Оберіть послугу...</option>
                        <option value="essential" style={{ background: '#111' }}>Essential — Стрижка (350 ₴)</option>
                        <option value="signature" style={{ background: '#111' }}>Signature — Стрижка + борода (650 ₴)</option>
                        <option value="prestige" style={{ background: '#111' }}>Prestige — VIP повний (1200 ₴)</option>
                        <option value="color" style={{ background: '#111' }}>Фарбування</option>
                        <option value="styling" style={{ background: '#111' }}>Premium Styling</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ fontFamily: 'Manrope', fontSize: '10px', letterSpacing: '0.2em', color: 'rgba(154,149,137,0.6)', display: 'block', marginBottom: '8px' }}>
                        ПОБАЖАННЯ
                      </label>
                      <textarea
                        rows={4}
                        value={form.message}
                        onChange={e => setForm({ ...form, message: e.target.value })}
                        onFocus={() => setFocused('message')}
                        onBlur={() => setFocused('')}
                        placeholder="Розкажіть про бажаний стиль або задайте питання..."
                        style={{ ...inputStyle('message'), resize: 'none', fontFamily: 'Manrope' }}
                      />
                    </div>

                    <button
                      type="submit"
                      style={{
                        width: '100%', padding: '16px',
                        background: 'linear-gradient(135deg, #C9A84C 0%, #8B6914 100%)',
                        border: 'none', fontFamily: 'Manrope', fontSize: '12px',
                        letterSpacing: '0.25em', fontWeight: 700, color: '#080808',
                        transition: 'all 0.3s', marginTop: '8px', cursor: 'none',
                      }}
                      onMouseEnter={e => { e.currentTarget.style.background = 'linear-gradient(135deg, #E8C97A 0%, #C9A84C 100%)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'linear-gradient(135deg, #C9A84C 0%, #8B6914 100%)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                    >
                      НАДІСЛАТИ ЗАЯВКУ
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
