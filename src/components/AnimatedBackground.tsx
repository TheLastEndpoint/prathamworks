import { useEffect, useRef } from 'react';

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext('2d')!;
    let W=0, H=0, raf: number;
    const mouse = { x: -999, y: -999 };

    type P = { x:number; y:number; vx:number; vy:number; r:number; hue:number };
    let pts: P[] = [];

    const init = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      const N = Math.min(Math.floor(W*H/10000), 130);
      pts = Array.from({length:N}, () => ({
        x: Math.random()*W, y: Math.random()*H,
        vx: (Math.random()-.5)*.5, vy: (Math.random()-.5)*.5,
        r: Math.random()*1.5+.5,
        hue: [239,199,160,330][Math.floor(Math.random()*4)]
      }));
    };

    const draw = () => {
      ctx.clearRect(0,0,W,H);
      // mouse spotlight
      const g = ctx.createRadialGradient(mouse.x,mouse.y,0,mouse.x,mouse.y,400);
      g.addColorStop(0,'rgba(99,102,241,0.06)');
      g.addColorStop(1,'transparent');
      ctx.fillStyle=g; ctx.fillRect(0,0,W,H);

      for(let i=0;i<pts.length;i++){
        for(let j=i+1;j<pts.length;j++){
          const dx=pts[i].x-pts[j].x, dy=pts[i].y-pts[j].y, d=Math.hypot(dx,dy);
          if(d<120){
            ctx.beginPath();
            ctx.strokeStyle=`rgba(99,102,241,${(1-d/120)*.12})`;
            ctx.lineWidth=.6;
            ctx.moveTo(pts[i].x,pts[i].y);
            ctx.lineTo(pts[j].x,pts[j].y);
            ctx.stroke();
          }
        }
        const dx=pts[i].x-mouse.x, dy=pts[i].y-mouse.y, d=Math.hypot(dx,dy);
        if(d<200){
          ctx.beginPath();
          ctx.strokeStyle=`rgba(99,102,241,${(1-d/200)*.5})`;
          ctx.lineWidth=.8;
          ctx.moveTo(pts[i].x,pts[i].y); ctx.lineTo(mouse.x,mouse.y); ctx.stroke();
          pts[i].vx += dx/d*.08*(1-d/200);
          pts[i].vy += dy/d*.08*(1-d/200);
        }
        ctx.beginPath();
        ctx.arc(pts[i].x,pts[i].y,pts[i].r,0,Math.PI*2);
        ctx.fillStyle=`hsla(${pts[i].hue},80%,70%,0.6)`; ctx.fill();
        const sp=Math.hypot(pts[i].vx,pts[i].vy);
        if(sp>1.3){pts[i].vx*=.97;pts[i].vy*=.97;}
        pts[i].x+=pts[i].vx; pts[i].y+=pts[i].vy;
        if(pts[i].x<0||pts[i].x>W)pts[i].vx*=-1;
        if(pts[i].y<0||pts[i].y>H)pts[i].vy*=-1;
      }
      raf=requestAnimationFrame(draw);
    };

    const onMove=(e:MouseEvent)=>{mouse.x=e.clientX;mouse.y=e.clientY;};
    init(); draw();
    window.addEventListener('mousemove',onMove);
    window.addEventListener('resize',init);
    return ()=>{cancelAnimationFrame(raf);window.removeEventListener('mousemove',onMove);window.removeEventListener('resize',init);};
  },[]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden" style={{background:'#030712'}}>
      <div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse 80% 50% at 50% -10%,rgba(99,102,241,0.15),transparent)'}} />
      <div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse 60% 40% at 80% 90%,rgba(56,189,248,0.07),transparent)'}} />
      <div style={{position:'absolute',inset:0,backgroundImage:'linear-gradient(rgba(99,102,241,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(99,102,241,0.03) 1px,transparent 1px)',backgroundSize:'64px 64px'}} />
      <canvas ref={canvasRef} style={{position:'absolute',inset:0}} />
    </div>
  );
}
