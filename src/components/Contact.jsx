import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from '../hooks/useInView';

const SOCIALS = [
  { name:'Instagram', handle:'@andriy.barber',       href:'https://instagram.com', icon:'📸' },
  { name:'Telegram',  handle:'@andriy_barber',        href:'https://t.me',          icon:'✈️' },
  { name:'TikTok',    handle:'@andriy.cuts',          href:'https://tiktok.com',    icon:'🎵' },
  { name:'Телефон',   handle:'+38 (097) 123-45-67',  href:'tel:+380971234567',     icon:'📞' },
];

function Field({ label, children }) {
  return (
    <div>
      <label style={{ fontFamily:'Manrope,sans-serif', fontSize:9, letterSpacing:'0.2em', color:'rgba(154,149,137,0.55)', display:'block', marginBottom:7 }}>{label}</label>
      {children}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name:'', phone:'', service:'', message:'' });
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [lRef, lVis] = useInView();
  const [rRef, rVis] = useInView();

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = async e => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 800));
    setSent(true);
    setSubmitting(false);
    setForm({ name:'', phone:'', service:'', message:'' });
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className="section-pad" style={{ background:'#0a0a0a', position:'relative' }}>
      <div style={{ position:'absolute', top:'15%', left:'-8%', width:360, height:360, borderRadius:'50%', background:'radial-gradient(circle, rgba(201,168,76,0.04) 0%, transparent 70%)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:'8%', right:'-4%', width:280, height:280, borderRadius:'50%', background:'radial-gradient(circle, rgba(201,168,76,0.03) 0%, transparent 70%)', pointerEvents:'none' }} />

      <div className="container">
        {/* Header */}
        <div style={{ textAlign:'center', marginBottom:'clamp(36px,5vw,56px)' }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:10, marginBottom:14 }}>
            <div style={{ width:32, height:1, background:'linear-gradient(to right, transparent, #C9A84C)' }} />
            <span style={{ fontFamily:'Manrope,sans-serif', fontSize:10, letterSpacing:'0.38em', color:'#C9A84C', fontWeight:600 }}>КОНТАКТИ</span>
            <div style={{ width:32, height:1, background:'linear-gradient(to left, transparent, #C9A84C)' }} />
          </div>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(32px,5vw,60px)', fontWeight:700, color:'#F5F0E8', lineHeight:1.1 }}>
            Запишіться <em style={{ fontStyle:'italic', fontWeight:400 }}>Зараз</em>
          </h2>
          <p style={{ fontFamily:'Manrope,sans-serif', fontSize:14, color:'rgba(154,149,137,0.65)', maxWidth:400, margin:'14px auto 0', lineHeight:1.7, fontWeight:300 }}>
            Залиште заявку — зв'яжусь протягом 2 годин
          </p>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'clamp(28px,6vw,72px)', alignItems:'start' }} className="contact-grid">
          {/* Left */}
          <div ref={lRef} style={{ opacity:lVis?1:0, transform:lVis?'none':'translateX(-32px)', transition:'opacity 0.75s, transform 0.75s' }}>
            <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(20px,2.5vw,26px)', color:'#F5F0E8', marginBottom:10 }}>Де мене знайти</h3>
            <p style={{ fontFamily:'Manrope,sans-serif', fontSize:14, color:'rgba(154,149,137,0.75)', lineHeight:1.75, fontWeight:300, marginBottom:8 }}>
              вул. Хрещатик 22, студія 4<br/>Київ, Україна 01001
            </p>
            <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:32 }}>
              <div style={{ width:7, height:7, borderRadius:'50%', background:'#C9A84C' }} />
              <span style={{ fontFamily:'Manrope,sans-serif', fontSize:11, color:'#C9A84C', letterSpacing:'0.1em' }}>Пн–Сб: 09:00–20:00</span>
            </div>

            <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
              {SOCIALS.map((s, i) => (
                <a key={i} href={s.href} target="_blank" rel="noopener noreferrer"
                  style={{ display:'flex', alignItems:'center', gap:14, padding:'clamp(10px,1.5vw,13px) 14px', background:'rgba(255,255,255,0.02)', border:'1px solid rgba(201,168,76,0.1)', textDecoration:'none', color:'rgba(154,149,137,0.7)', transition:'all 0.25s' }}
                  onMouseEnter={e => { e.currentTarget.style.background='rgba(201,168,76,0.055)'; e.currentTarget.style.borderColor='rgba(201,168,76,0.28)'; e.currentTarget.style.color='#C9A84C'; }}
                  onMouseLeave={e => { e.currentTarget.style.background='rgba(255,255,255,0.02)'; e.currentTarget.style.borderColor='rgba(201,168,76,0.1)'; e.currentTarget.style.color='rgba(154,149,137,0.7)'; }}>
                  <span style={{ fontSize:16 }}>{s.icon}</span>
                  <div>
                    <div style={{ fontFamily:'Manrope,sans-serif', fontSize:9, letterSpacing:'0.18em', fontWeight:600, color:'inherit' }}>{s.name.toUpperCase()}</div>
                    <div style={{ fontFamily:'Manrope,sans-serif', fontSize:13, color:'#F5F0E8', marginTop:2 }}>{s.handle}</div>
                  </div>
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none" style={{ marginLeft:'auto', flexShrink:0, color:'inherit' }} aria-hidden="true">
                    <path d="M1.5 8.5L8.5 1.5M8.5 1.5H3.5M8.5 1.5v5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/>
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div ref={rRef} style={{ opacity:rVis?1:0, transform:rVis?'none':'translateX(32px)', transition:'opacity 0.75s 0.1s, transform 0.75s 0.1s' }}>
            <div style={{ background:'rgba(255,255,255,0.02)', border:'1px solid rgba(201,168,76,0.12)', padding:'clamp(24px,4vw,44px) clamp(20px,3.5vw,38px)', position:'relative' }}>
              <div style={{ position:'absolute', top:0, left:'14%', right:'14%', height:1, background:'linear-gradient(90deg, transparent, rgba(201,168,76,0.45), transparent)' }} />

              {sent ? (
                <motion.div initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }}
                  style={{ textAlign:'center', padding:'clamp(28px,5vw,44px) 0' }}>
                  <div style={{ width:52, height:52, borderRadius:'50%', background:'rgba(201,168,76,0.09)', border:'1px solid rgba(201,168,76,0.38)', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px' }}>
                    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true"><path d="M4 11l5 5L18 6" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(18px,2.5vw,22px)', color:'#F5F0E8', marginBottom:10 }}>Дякуємо!</h3>
                  <p style={{ fontFamily:'Manrope,sans-serif', fontSize:13, color:'rgba(154,149,137,0.7)', lineHeight:1.6 }}>Ваш запит отримано. Зв'яжусь протягом 2 годин.</p>
                </motion.div>
              ) : (
                <form onSubmit={submit} noValidate>
                  <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(18px,2.2vw,22px)', color:'#F5F0E8', marginBottom:24, fontWeight:600 }}>Залишити заявку</h3>
                  <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12 }} className="form-row">
                      <Field label="ІМ'Я *"><input required value={form.name} onChange={set('name')} placeholder="Олексій" className="p-input" /></Field>
                      <Field label="ТЕЛЕФОН *"><input required value={form.phone} onChange={set('phone')} placeholder="+38 (097)..." className="p-input" type="tel" /></Field>
                    </div>
                    <Field label="ПОСЛУГА">
                      <select value={form.service} onChange={set('service')} className="p-input" style={{ cursor:'pointer' }}>
                        <option value="" style={{ background:'#111' }}>Оберіть послугу...</option>
                        <option style={{ background:'#111' }}>Essential — Стрижка (350 ₴)</option>
                        <option style={{ background:'#111' }}>Signature — Стрижка + борода (650 ₴)</option>
                        <option style={{ background:'#111' }}>Prestige — VIP (1200 ₴)</option>
                        <option style={{ background:'#111' }}>Фарбування</option>
                        <option style={{ background:'#111' }}>Premium Styling</option>
                      </select>
                    </Field>
                    <Field label="ПОБАЖАННЯ">
                      <textarea value={form.message} onChange={set('message')} rows={3} placeholder="Розкажіть про бажаний стиль..." className="p-input" style={{ resize:'none' }} />
                    </Field>
                    <button type="submit" disabled={submitting}
                      style={{ width:'100%', padding:'clamp(13px,1.8vw,16px)', background:submitting?'rgba(201,168,76,0.5)':'linear-gradient(135deg,#C9A84C,#8B6914)', border:'none', fontFamily:'Manrope,sans-serif', fontSize:11, letterSpacing:'0.22em', fontWeight:700, color:'#080808', cursor:submitting?'not-allowed':'pointer', transition:'all 0.25s', marginTop:4 }}
                      onMouseEnter={e => { if(!submitting){ e.currentTarget.style.background='linear-gradient(135deg,#E8C97A,#C9A84C)'; e.currentTarget.style.transform='translateY(-1px)'; }}}
                      onMouseLeave={e => { e.currentTarget.style.background='linear-gradient(135deg,#C9A84C,#8B6914)'; e.currentTarget.style.transform='translateY(0)'; }}>
                      {submitting ? 'НАДСИЛАЄМО...' : 'НАДІСЛАТИ ЗАЯВКУ'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media(max-width:768px){
          .contact-grid{ grid-template-columns:1fr!important; }
          .form-row{ grid-template-columns:1fr!important; }
        }
      `}</style>
    </section>
  );
}
