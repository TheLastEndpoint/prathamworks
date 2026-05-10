import { useEffect, useRef } from 'react';

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const trail = useRef<HTMLDivElement[]>([]);
  const pos = useRef({ x: -200, y: -200 });
  const ringPos = useRef({ x: -200, y: -200 });
  const history = useRef<{x:number;y:number}[]>(Array(20).fill({x:-200,y:-200}));

  useEffect(() => {
    let raf: number;

    const move = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      history.current.unshift({ x: e.clientX, y: e.clientY });
      history.current.pop();
      if (dot.current) {
        dot.current.style.left = e.clientX + 'px';
        dot.current.style.top  = e.clientY + 'px';
      }
      trail.current.forEach((t, i) => {
        const p = history.current[Math.min(i * 2, 19)];
        if (t && p) { t.style.left = p.x+'px'; t.style.top = p.y+'px'; }
      });
    };

    const down = () => { if(dot.current) { dot.current.style.transform='translate(-50%,-50%) scale(0.5)'; dot.current.style.background='#f472b6'; } };
    const up   = () => { if(dot.current) { dot.current.style.transform='translate(-50%,-50%) scale(1)'; dot.current.style.background='#6366f1'; } };

    const hover = () => { if(ring.current) { ring.current.style.width='56px'; ring.current.style.height='56px'; ring.current.style.borderColor='rgba(99,102,241,0.9)'; } };
    const unhover = () => { if(ring.current) { ring.current.style.width='36px'; ring.current.style.height='36px'; ring.current.style.borderColor='rgba(99,102,241,0.45)'; } };

    document.querySelectorAll('a,button,[data-hover]').forEach(el => {
      el.addEventListener('mouseenter', hover);
      el.addEventListener('mouseleave', unhover);
    });

    const loop = () => {
      ringPos.current.x += (pos.current.x - ringPos.current.x) * 0.1;
      ringPos.current.y += (pos.current.y - ringPos.current.y) * 0.1;
      if (ring.current) {
        ring.current.style.left = ringPos.current.x + 'px';
        ring.current.style.top  = ringPos.current.y + 'px';
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', move);
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    loop();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('mousemove', move); window.removeEventListener('mousedown', down); window.removeEventListener('mouseup', up); };
  }, []);

  return <>
    <div ref={dot} style={{ position:'fixed', width:8, height:8, background:'#6366f1', borderRadius:'50%', pointerEvents:'none', zIndex:99999, transform:'translate(-50%,-50%)', transition:'transform 0.15s, background 0.15s', willChange:'left,top' }} />
    <div ref={ring} style={{ position:'fixed', width:36, height:36, border:'1.5px solid rgba(99,102,241,0.45)', borderRadius:'50%', pointerEvents:'none', zIndex:99998, transform:'translate(-50%,-50%)', transition:'width 0.35s, height 0.35s, border-color 0.35s', willChange:'left,top' }} />
    {Array.from({length:8}).map((_,i) => (
      <div key={i} ref={el=>{if(el)trail.current[i]=el}} style={{ position:'fixed', borderRadius:'50%', pointerEvents:'none', zIndex:99990, transform:'translate(-50%,-50%)', width:(1-i/8)*5+1, height:(1-i/8)*5+1, background:'rgba(99,102,241,'+(1-i/8)*0.18+')', willChange:'left,top' }} />
    ))}
  </>;
}
