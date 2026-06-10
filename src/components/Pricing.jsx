import { useState } from 'react';
import { useInView } from '../hooks/useInView';

const PLANS = [
  { name:'Essential', nameUa:'Базовий', price:'350', desc:'Ідеальний вибір для першого знайомства зі студією', popular:false,
    features:[['Чоловіча стрижка',true],['Укладка',true],['Консультація',true],['Оформлення бороди',false],['Преміум-продукти',false],['Пріоритетний запис',false]] },
  { name:'Signature', nameUa:'Підпис', price:'650', desc:'Найпопулярніший вибір для тих, хто цінує повний сервіс', popular:true,
    features:[['Чоловіча стрижка',true],['Укладка',true],['Консультація',true],['Оформлення бороди',true],['Преміум-продукти',true],['Пріоритетний запис',false]] },
  { name:'Prestige', nameUa:'Престиж', price:'1200', desc:'Ексклюзивний VIP-досвід без компромісів', popular:false,
    features:[['Чоловіча стрижка',true],['Укладка',true],['Консультація',true],['Оформлення бороди',true],['Преміум-продукти',true],['Пріоритетний запис',true]] },
];

function Card({ plan, index }) {
  const [hov, setHov] = useState(false);
  const [ref, vis] = useInView();

  return (
    <div ref={ref} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        position:'relative',
        padding:'clamp(28px,4vw,48px) clamp(20px,3vw,36px)',
        background: plan.popular ? 'rgba(201,168,76,0.07)' : hov ? 'rgba(255,255,255,0.025)' : 'rgba(255,255,255,0.015)',
        border:`1px solid ${plan.popular ? 'rgba(201,168,76,0.4)' : hov ? 'rgba(201,168,76,0.2)' : 'rgba(201,168,76,0.09)'}`,
        transition:'all 0.35s',
        transform: vis ? (plan.popular ? 'scale(1.04)' : hov ? 'translateY(-4px)' : 'none') : 'translateY(40px)',
        opacity: vis ? 1 : 0,
        transitionDelay: `${index * 0.1}s`,
        boxShadow: plan.popular ? '0 0 50px rgba(201,168,76,0.1)' : 'none',
        cursor:'none',
      }}>
      {plan.popular && <>
        <div style={{ position:'absolute', top:-1, left:'50%', transform:'translateX(-50%)', padding:'4px 18px', background:'linear-gradient(135deg,#C9A84C,#8B6914)', fontFamily:'Manrope,sans-serif', fontSize:8, letterSpacing:'0.28em', color:'#080808', fontWeight:700, whiteSpace:'nowrap' }}>НАЙПОПУЛЯРНІШЕ</div>
        <div style={{ position:'absolute', top:0, left:'15%', right:'15%', height:1, background:'linear-gradient(90deg,transparent,#C9A84C,transparent)' }} />
      </>}

      <div style={{ fontFamily:'Manrope,sans-serif', fontSize:9, letterSpacing:'0.32em', color:plan.popular?'#C9A84C':'rgba(154,149,137,0.5)', marginBottom:6 }}>{plan.name.toUpperCase()}</div>
      <div style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(20px,2.5vw,26px)', color:'#F5F0E8', marginBottom:18 }}>{plan.nameUa}</div>

      <div style={{ display:'flex', alignItems:'flex-start', gap:3, marginBottom:4 }}>
        <span style={{ fontFamily:'Manrope,sans-serif', fontSize:14, color:'#C9A84C', marginTop:8, fontWeight:600 }}>₴</span>
        <span className={plan.popular ? 'gold-text' : ''} style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(40px,5vw,52px)', fontWeight:700, lineHeight:1, color:plan.popular?undefined:'#F5F0E8' }}>{plan.price}</span>
      </div>
      <div style={{ fontFamily:'Manrope,sans-serif', fontSize:9, color:'rgba(154,149,137,0.44)', letterSpacing:'0.12em', marginBottom:16 }}>ЗА СЕСІЮ</div>
      <div style={{ height:1, background:plan.popular?'rgba(201,168,76,0.18)':'rgba(255,255,255,0.055)', marginBottom:16 }} />
      <p style={{ fontFamily:'Manrope,sans-serif', fontSize:12, color:'rgba(154,149,137,0.75)', lineHeight:1.6, marginBottom:22, fontWeight:300 }}>{plan.desc}</p>

      <ul style={{ listStyle:'none', display:'flex', flexDirection:'column', gap:10, marginBottom:28 }}>
        {plan.features.map(([f, ok]) => (
          <li key={f} style={{ display:'flex', alignItems:'center', gap:10, opacity:ok?1:0.32 }}>
            <div style={{ width:16, height:16, borderRadius:'50%', border:`1px solid ${ok?(plan.popular?'rgba(201,168,76,0.4)':'rgba(255,255,255,0.14)'):'rgba(255,255,255,0.07)'}`, background:ok?(plan.popular?'rgba(201,168,76,0.12)':'rgba(255,255,255,0.04)'):'transparent', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
              {ok
                ? <svg width="7" height="7" viewBox="0 0 7 7" fill="none" aria-hidden="true"><path d="M1 3.5l1.8 1.8 3.2-3.2" stroke={plan.popular?'#C9A84C':'#F5F0E8'} strokeWidth="1.1" strokeLinecap="round"/></svg>
                : <svg width="6" height="6" viewBox="0 0 6 6" fill="none" aria-hidden="true"><path d="M1 1l4 4M5 1L1 5" stroke="rgba(255,255,255,0.28)" strokeWidth="0.9" strokeLinecap="round"/></svg>}
            </div>
            <span style={{ fontFamily:'Manrope,sans-serif', fontSize:12, color:ok?(plan.popular?'#F5F0E8':'rgba(245,240,232,0.78)'):'rgba(154,149,137,0.38)' }}>{f}</span>
          </li>
        ))}
      </ul>

      <button onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior:'smooth' })}
        style={{
          width:'100%', padding:'clamp(11px,1.5vw,14px)',
          background: plan.popular ? 'linear-gradient(135deg,#C9A84C,#8B6914)' : 'transparent',
          border: plan.popular ? 'none' : '1px solid rgba(201,168,76,0.3)',
          fontFamily:'Manrope,sans-serif', fontSize:11, letterSpacing:'0.2em', fontWeight:700,
          color: plan.popular ? '#080808' : '#C9A84C', cursor:'pointer', transition:'all 0.25s',
        }}
        onMouseEnter={e => plan.popular
          ? e.currentTarget.style.background='linear-gradient(135deg,#E8C97A,#C9A84C)'
          : (e.currentTarget.style.background='rgba(201,168,76,0.09)', e.currentTarget.style.borderColor='rgba(201,168,76,0.55)')}
        onMouseLeave={e => plan.popular
          ? e.currentTarget.style.background='linear-gradient(135deg,#C9A84C,#8B6914)'
          : (e.currentTarget.style.background='transparent', e.currentTarget.style.borderColor='rgba(201,168,76,0.3)')}>
        {plan.popular ? 'НАЙПОПУЛЯРНІШЕ' : plan.name === 'Prestige' ? 'VIP ДОСВІД' : 'ОБРАТИ ПЛАН'}
      </button>
    </div>
  );
}

export default function Pricing() {
  const [ref, vis] = useInView();
  return (
    <section id="pricing" className="section-pad" style={{ background:'#080808', position:'relative' }}>
      <div style={{ position:'absolute', inset:0, backgroundImage:'linear-gradient(rgba(201,168,76,0.02) 1px,transparent 1px),linear-gradient(90deg,rgba(201,168,76,0.02) 1px,transparent 1px)', backgroundSize:'75px 75px', pointerEvents:'none' }} />
      <div className="container" style={{ maxWidth:1080, position:'relative' }}>
        <div ref={ref} style={{ textAlign:'center', marginBottom:'clamp(40px,6vw,64px)', opacity:vis?1:0, transform:vis?'none':'translateY(24px)', transition:'opacity 0.7s, transform 0.7s' }}>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:10, marginBottom:14 }}>
            <div style={{ width:32, height:1, background:'linear-gradient(to right, transparent, #C9A84C)' }} />
            <span style={{ fontFamily:'Manrope,sans-serif', fontSize:10, letterSpacing:'0.38em', color:'#C9A84C', fontWeight:600 }}>ЦІНИ</span>
            <div style={{ width:32, height:1, background:'linear-gradient(to left, transparent, #C9A84C)' }} />
          </div>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'clamp(32px,5vw,60px)', fontWeight:700, color:'#F5F0E8', lineHeight:1.1 }}>
            Прозорі <em style={{ fontStyle:'italic', fontWeight:400 }}>Тарифи</em>
          </h2>
          <p style={{ fontFamily:'Manrope,sans-serif', fontSize:14, color:'rgba(154,149,137,0.65)', maxWidth:400, margin:'14px auto 0', lineHeight:1.7, fontWeight:300 }}>Жодних прихованих платежів — лише чесна якість</p>
        </div>

        <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'clamp(12px,2vw,22px)', alignItems:'start' }} className="pricing-grid">
          {PLANS.map((p, i) => <Card key={p.name} plan={p} index={i} />)}
        </div>
        <p style={{ textAlign:'center', marginTop:36, fontFamily:'Manrope,sans-serif', fontSize:11, color:'rgba(154,149,137,0.4)', letterSpacing:'0.08em' }}>
          * Ціни у гривнях. Вартість може змінюватися залежно від складності роботи.
        </p>
      </div>
      <style>{`@media(max-width:860px){ .pricing-grid{ grid-template-columns:1fr!important } .pricing-grid>div[style*="scale(1.04)"]{ transform:none!important } }`}</style>
    </section>
  );
}
