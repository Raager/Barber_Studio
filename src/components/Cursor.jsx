import { useEffect, useRef } from 'react';

export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0, rx: 0, ry: 0 });
  const raf = useRef(null);

  useEffect(() => {
    // Only on pointer:fine devices
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const onMove = (e) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX + 'px';
        dotRef.current.style.top  = e.clientY + 'px';
      }
    };

    const lerp = (a, b, t) => a + (b - a) * t;
    const loop = () => {
      pos.current.rx = lerp(pos.current.rx, pos.current.x, 0.13);
      pos.current.ry = lerp(pos.current.ry, pos.current.y, 0.13);
      if (ringRef.current) {
        ringRef.current.style.left = pos.current.rx + 'px';
        ringRef.current.style.top  = pos.current.ry + 'px';
      }
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);
    window.addEventListener('mousemove', onMove, { passive: true });

    const grow = () => {
      if (dotRef.current)  dotRef.current.style.transform  = 'translate(-50%,-50%) scale(2.2)';
      if (ringRef.current) { ringRef.current.style.width = '54px'; ringRef.current.style.height = '54px'; ringRef.current.style.borderColor = 'rgba(201,168,76,0.75)'; }
    };
    const shrink = () => {
      if (dotRef.current)  dotRef.current.style.transform  = 'translate(-50%,-50%) scale(1)';
      if (ringRef.current) { ringRef.current.style.width = '34px'; ringRef.current.style.height = '34px'; ringRef.current.style.borderColor = 'rgba(201,168,76,0.45)'; }
    };

    // Use event delegation instead of per-element listeners
    document.addEventListener('mouseover', (e) => { if (e.target.closest('a,button,[data-hover]')) grow(); }, { passive: true });
    document.addEventListener('mouseout',  (e) => { if (e.target.closest('a,button,[data-hover]')) shrink(); }, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
}
