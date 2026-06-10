const ITEMS = ['ПРЕМІУМ СТРИЖКИ','BEARD GROOMING','ФАРБУВАННЯ','LUXURY STYLING','АВТОРСЬКИЙ ПІДХІД','EXCLUSIVE CUTS','WEDDING STYLING'];
const doubled = [...ITEMS, ...ITEMS];

export default function Ticker() {
  return (
    <div style={{ overflow:'hidden', borderTop:'1px solid rgba(201,168,76,0.07)', borderBottom:'1px solid rgba(201,168,76,0.07)', background:'rgba(201,168,76,0.015)', padding:'12px 0' }} aria-hidden="true">
      <div className="ticker" style={{ display:'flex', gap:36, width:'max-content' }}>
        {doubled.map((item, i) => (
          <div key={i} style={{ display:'flex', alignItems:'center', gap:36, whiteSpace:'nowrap' }}>
            <span style={{ fontFamily:'Manrope,sans-serif', fontSize:10, letterSpacing:'0.35em', color:'rgba(154,149,137,0.55)', fontWeight:500 }}>{item}</span>
            <span style={{ color:'#C9A84C', opacity:0.35, fontSize:6 }}>●</span>
          </div>
        ))}
      </div>
    </div>
  );
}
