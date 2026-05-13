export default function Ticker() {
  const items = ['ПРЕМІУМ СТРИЖКИ', 'БОРОДООБРОБКА', 'СТИЛЬНІ ТРАНСФОРМАЦІЇ', 'ФАРБУВАННЯ', 'АВТОРСЬКИЙ ПІДХІД', 'EXCLUSIVE CUTS', 'LUXURY GROOMING'];
  const doubled = [...items, ...items];

  return (
    <div className="relative overflow-hidden py-5" style={{ borderTop: '1px solid rgba(201,168,76,0.08)', borderBottom: '1px solid rgba(201,168,76,0.08)', background: 'rgba(201,168,76,0.02)' }}>
      <div className="ticker flex gap-12" style={{ width: 'max-content' }}>
        {doubled.map((item, i) => (
          <div key={i} className="flex items-center gap-12 whitespace-nowrap">
            <span style={{ fontFamily: 'Manrope', fontSize: '11px', letterSpacing: '0.35em', color: 'rgba(154,149,137,0.6)', fontWeight: 500 }}>
              {item}
            </span>
            <svg width="6" height="6" viewBox="0 0 6 6">
              <circle cx="3" cy="3" r="2.5" fill="#C9A84C" opacity="0.5" />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}
