import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export default function Splash({ onComplete }: { onComplete: () => void }) {
  const [pct, setPct] = useState(0);
  const letters = ['P','R','A','T','H','A','M'];

  useEffect(() => {
    let p = 0;
    const iv = setInterval(() => {
      p += 1.8;
      setPct(Math.min(p, 100));
      if (p >= 100) { clearInterval(iv); setTimeout(onComplete, 500); }
    }, 28);
    return () => clearInterval(iv);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center"
      style={{ background: '#030712' }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse 60% 60% at 50% 50%,rgba(99,102,241,0.12),transparent)'}} />
      
      <div style={{display:'flex',gap:'0.15em',marginBottom:'3rem',fontFamily:'var(--font-display)'}}>
        {letters.map((l, i) => (
          <motion.span key={i}
            style={{ fontSize:'clamp(3rem,8vw,6rem)', fontWeight:700, letterSpacing:'-0.04em', color: i===0?'#6366f1':'#f8fafc', lineHeight:1 }}
            initial={{ opacity:0, y:60, filter:'blur(12px)' }}
            animate={{ opacity:1, y:0, filter:'blur(0px)' }}
            transition={{ duration:0.7, delay: i*0.07, ease:[0.16,1,0.3,1] }}
          >{l}</motion.span>
        ))}
      </div>

      <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.5}}
        style={{fontFamily:'var(--font-mono)',fontSize:'0.7rem',color:'rgba(148,163,184,0.7)',letterSpacing:'0.25em',textTransform:'uppercase',marginBottom:'2.5rem'}}
      >Backend Developer</motion.p>

      <div style={{width:'200px',height:'1px',background:'rgba(99,102,241,0.15)',borderRadius:'1px',overflow:'hidden',position:'relative'}}>
        <motion.div style={{height:'100%',background:'linear-gradient(90deg,#6366f1,#38bdf8)',width:`${pct}%`,transition:'width 0.1s'}} />
      </div>
      <motion.p initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.3}}
        style={{fontFamily:'var(--font-mono)',fontSize:'0.65rem',color:'rgba(100,116,139,0.6)',marginTop:'0.75rem'}}
      >{Math.floor(pct)}%</motion.p>
    </motion.div>
  );
}
