import { useState } from 'react';
import { useInView } from '../hooks/useInView';

const SERVICES = [
  { icon:'✂', title:'Стрижки',        desc:'Авторські техніки для будь-якого типу волосся. Від класики до авангарду.', features:['Консультація','Фінальна укладка','Стайлінг-продукти'], color:'#C9A84C' },
  { icon:'◈', title:'Фарбування',      desc:'Балаяж, омбре, авторські техніки з преміум-матеріалами Wella та Schwarzkopf.', features:['Аналіз структури','Індивідуальна формула','Маска для волосся'], color:'#E8C97A' },
  { icon:'〜', title:'Укладка',         desc:'Повний стайлінг для будь-якого випадку — від повсякденного до весільного.', features:['Event-стайлінг','Термозахист','Фіксація на весь день'], color:'#C9A84C' },
  { icon:'▲', title:'Beard Trim',       desc:'Класичне гоління з гарячим рушником, формування та догляд за бородою.', features:['Формування контуру','Гаряче гоління','Зволожуючий крем'], color:'#E8C97A' },
  { icon:'◆', title:'Premium Styling', desc:'VIP-послуга "все включено" — 2-годинна сесія з ексклюзивним результатом.', features:['2 год. сесія','Преміум-продукти','Постійна підтримка'], color:'#C9A84C', featured:true },
];

function Card({ s, index }) {
  const [hov, setHov] = useState(false);
  const [ref, vis] = useInView();

  return (
    <div ref={ref} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        position:'relative', padding:'clamp(24px,3vw,40px) clamp(20px,2.5vw,32px)',
        background: hov ? 'rgba(201,168,76,0.045)' : 'rgba(255,255,255,0.02)',
        border:`1px solid ${hov ? 'rgba(201,168,76,0.3)' : 'rgba(201,168,76,0.09)'}`,
        transition:'all 0.35s',
        transform: vis ? `translateY(${hov?-6:0}px)` : 'translateY(48px)',
        opacity: vis ? 1 : 0,
        transitionDelay: `${index * 0.08}s`,
        boxShadow: hov ? '0 20px 50px rgba(201,168,76,0.07)' : 'none',
        cursor:'none',
      }}>
      {s.featured && <div style={{ position:'absolute', top:-1, right:22, padding:'3px 12px', background:'linear-gradient(135deg,#C9A84C,#8B6914)', fontFamily:'Manrope,sans-serif', fontSize:8, letterSpacing:'0.22em', color:'#080808', fontWeight:700 }}>POPULAR</div>}
      <div style={{ position:'absolute', top:0, left:0, right:0, height:1, background:`linear-gradient(90deg, transparent, ${s.color}, transparent)`, opacity:hov?1:0, transition:'opacity 0.35s' }} />

      <div style={{ width:46, height:46, display:'flex', alignItems:'center', justifyContent:'center', border:`1px solid ${s.color}28`, background:`${s.color}0a`, marginBottom:20, fontSize:18, color:s.color, transition:'all 0.3s', ...(hov && {background:`${s.color}18`, borderColor:`${s.color}55`}) }}>{s.icon}</div>
      <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(18px,2.2vw,22px)', color:'#F5F0E8', fontWeight:600, marginBottom:10 }}>{s.title}</h3>
      <p style={{ fontFamily:'Manrope,sans-serif', fontSize:13, color:'rgba(154,149,137,0.8)', lineHeight:1.7, marginBottom:20, fontWeight:300 }}>{s.desc}</p>
      <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:7 }}>
        {s.features.map(f => (
          <li key={f} style={{ display:'flex', alignItems:'center', gap:9 }}>
            <div style={{ width:3, height:3, borderRadius:'50%', background:s.color, flexShrink:0 }} />
            <span style={{ fontFamily:'Manrope,sans-serif', fontSize:11, color:'rgba(245,240,232,0.55)', letterSpacing:'0.04em' }}>{f}</span>
          </li>
        ))}
      </ul>
      <div style={{ marginTop:24, display:'flex', alignItems:'center', gap:8, opacity:hov?1:0, transform:`translateX(${hov?0:-8}px)`, transition:'all 0.3s' }}>
        <span style={{ fontFamily:'Manrope,sans-serif', fontSize:10, color:s.color, letterSpacing:'0.15em', fontWeight:600 }}>ДІЗНАТИСЬ БІЛЬШЕ</span>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M2 7h10M7 2l5 5-5 5" stroke={s.color} strokeWidth="1.1" strokeLinecap="round"/></svg>
      </div>
    </div>
  );
}

export default function Services() {
  const [ref, vis] = useInView();
  return (
    <section id="services" className="section-pad" style={{ background:'#0a0a0a' }}>
      <div className="container">
        <div ref={ref} style={{ textAlign:'center', marginBottom:'clamp(40px,6vw,64px)', opacity:vis?1:0, transform:vis?'none':'translateY(28px)', transition:'opacity 0.7s, transform 0.7s' }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:10, marginBottom:14 }}>
            <div style={{ width:32, height:1, background:'linear-gradient(to right, transparent, #C9A84C)' }} />
            <span style={{ fontFamily:'Manrope,sans-serif', fontSize:10, letterSpacing:'0.38em', color:'#C9A84C', fontWeight:600 }}>ПОСЛУГИ</span>
            <div style={{ width:32, height:1, background:'linear-gradient(to left, transparent, #C9A84C)' }} />
          </div>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(32px,5vw,60px)', fontWeight:700, color:'#F5F0E8', lineHeight:1.1 }}>
            Преміум <em style={{ fontStyle:'italic', fontWeight:400 }}>Послуги</em>
          </h2>
          <p style={{ fontFamily:'Manrope,sans-serif', fontSize:14, color:'rgba(154,149,137,0.7)', maxWidth:440, margin:'16px auto 0', lineHeight:1.7, fontWeight:300 }}>
            Від класичних до авангардних технік — ваш стиль у надійних руках
          </p>
        </div>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap:'clamp(12px,2vw,22px)' }}>
          {SERVICES.map((s, i) => <Card key={s.title} s={s} index={i} />)}
        </div>
      </div>
    </section>
  );
}
