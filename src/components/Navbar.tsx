import { motion, useScroll } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';

const NAV = [
  { label: 'Experience', id: 'experience' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Certifications', id: 'certifications' },
  { label: 'Education', id: 'education' },
  { label: 'Contact', id: 'contact' },
];

function MagBtn({ children, onClick, href, download, className }: { children: React.ReactNode; onClick?: ()=>void; href?: string; download?: string; className?: string }) {
  const ref = useRef<any>(null);
  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect(); if(!r) return;
    const x = (e.clientX-r.left-r.width/2)*0.4, y = (e.clientY-r.top-r.height/2)*0.4;
    if(ref.current) ref.current.style.transform = `translate(${x}px,${y}px)`;
  };
  const onLeave = () => { if(ref.current) ref.current.style.transform='translate(0,0)'; };
  const s = { transition:'transform 0.4s cubic-bezier(0.16,1,0.3,1)' };
  if(href) return <a ref={ref} href={href} download={download} className={className} onMouseMove={onMove} onMouseLeave={onLeave} style={s}>{children}</a>;
  return <button ref={ref} className={className} onClick={onClick} onMouseMove={onMove} onMouseLeave={onLeave} style={s}>{children}</button>;
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [active, setActive] = useState('');
  const { scrollY } = useScroll();

  useEffect(() => scrollY.on('change', v => setScrolled(v > 60)), [scrollY]);

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if(e.isIntersecting) setActive(e.target.id); });
    }, { threshold: 0.4 });
    document.querySelectorAll('section[id]').forEach(s => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  const go = (id: string) => { document.getElementById(id)?.scrollIntoView({behavior:'smooth'}); setMobile(false); };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.1, ease: [0.16,1,0.3,1] }}
      style={{
        position:'fixed',top:0,left:0,right:0,zIndex:100,
        padding: scrolled ? '0.75rem 2rem' : '1.25rem 2rem',
        background: scrolled ? 'rgba(3,7,18,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(99,102,241,0.1)' : '1px solid transparent',
        transition: 'all 0.4s cubic-bezier(0.16,1,0.3,1)',
        display:'flex',alignItems:'center',justifyContent:'space-between',
      }}
    >
      <MagBtn onClick={() => window.scrollTo({top:0,behavior:'smooth'})}
        style={{ fontFamily:'var(--font-display)', fontWeight:700, fontSize:'1.1rem', letterSpacing:'-0.03em', color:'#f8fafc', background:'none', border:'none' } as any}
      >
        <span style={{color:'#6366f1'}}>PM</span>
        <span style={{color:'rgba(100,116,139,0.6)',fontFamily:'var(--font-mono)',fontSize:'0.75rem',marginLeft:'0.25rem'}}>.</span>
        <span style={{color:'rgba(148,163,184,0.5)',fontFamily:'var(--font-mono)',fontSize:'0.75rem'}}>dev</span>
      </MagBtn>

      <nav style={{display:'flex',alignItems:'center',gap:'0.25rem'}} className="hidden md:flex">
        {NAV.map(n => (
          <MagBtn key={n.id} onClick={() => go(n.id)}
            style={{ fontFamily:'var(--font-mono)', fontSize:'0.7rem', letterSpacing:'0.08em', textTransform:'uppercase', padding:'0.4rem 0.75rem', color: active===n.id?'#6366f1':'rgba(148,163,184,0.7)', background:'none', border:'none', position:'relative', transition:'color 0.2s' } as any}
          >
            {active===n.id && <motion.span layoutId="nav-active" style={{position:'absolute',inset:0,background:'rgba(99,102,241,0.08)',borderRadius:'4px',border:'1px solid rgba(99,102,241,0.2)'}} transition={{type:'spring',bounce:0.2,duration:0.5}} />}
            <span style={{position:'relative'}}>{n.label}</span>
          </MagBtn>
        ))}
      </nav>

      <div style={{display:'flex',alignItems:'center',gap:'0.75rem'}}>
        <MagBtn href="/Resi.pdf" download="Pratham_Mishra_Resume.pdf"
          style={{ fontFamily:'var(--font-mono)', fontSize:'0.7rem', letterSpacing:'0.08em', textTransform:'uppercase', padding:'0.5rem 1.1rem', color:'#6366f1', border:'1px solid rgba(99,102,241,0.4)', borderRadius:'4px', background:'transparent', display:'flex', alignItems:'center', gap:'0.35rem', textDecoration:'none', transition:'all 0.25s' } as any}
          className="hidden md:flex hover:bg-indigo-500/10"
        >
          <Download size={12} /> Resume
        </MagBtn>
        <button className="md:hidden" onClick={() => setMobile(!mobile)} style={{color:'rgba(148,163,184,0.7)',background:'none',border:'none',padding:'0.25rem'}}>
          {mobile ? <X size={20}/> : <Menu size={20}/>}
        </button>
      </div>

      {mobile && (
        <motion.div initial={{opacity:0,y:-10}} animate={{opacity:1,y:0}}
          style={{position:'absolute',top:'100%',left:0,right:0,background:'rgba(3,7,18,0.97)',backdropFilter:'blur(20px)',borderBottom:'1px solid rgba(99,102,241,0.1)',padding:'1rem 2rem',display:'flex',flexDirection:'column',gap:'0.5rem'}}
        >
          {NAV.map(n => (
            <button key={n.id} onClick={()=>go(n.id)} style={{fontFamily:'var(--font-mono)',fontSize:'0.75rem',color:'rgba(148,163,184,0.8)',textAlign:'left',background:'none',border:'none',padding:'0.5rem 0',borderBottom:'1px solid rgba(99,102,241,0.06)',textTransform:'uppercase',letterSpacing:'0.1em'}}>
              {n.label}
            </button>
          ))}
          <a href="/Resi.pdf" download style={{fontFamily:'var(--font-mono)',fontSize:'0.75rem',color:'#6366f1',display:'flex',alignItems:'center',gap:'0.4rem',marginTop:'0.5rem',textDecoration:'none'}}>
            <Download size={12}/> Download Resume
          </a>
        </motion.div>
      )}
    </motion.header>
  );
}
