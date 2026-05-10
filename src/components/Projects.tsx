import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useRef } from 'react';
import { resumeData } from '../data';
import { Github, ExternalLink } from 'lucide-react';
import { SectionHeader } from './Experience';

function Card({ p, i }: { p: typeof resumeData.projects[0]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0.5), my = useMotionValue(0.5);
  const smx = useSpring(mx,{stiffness:140,damping:16}), smy = useSpring(my,{stiffness:140,damping:16});
  const rotX = useTransform(smy,[0,1],['7deg','-7deg']);
  const rotY = useTransform(smx,[0,1],['-7deg','7deg']);
  const glow = useTransform([smx,smy],([x,y]:[number,number])=>`radial-gradient(circle at ${x*100}% ${y*100}%,rgba(56,189,248,0.1),transparent 65%)`);

  const onMove=(e:React.MouseEvent)=>{const r=ref.current!.getBoundingClientRect();mx.set((e.clientX-r.left)/r.width);my.set((e.clientY-r.top)/r.height);};
  const onLeave=()=>{mx.set(0.5);my.set(0.5);};
  const tech = p.stack.split(' | ');

  return (
    <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}
      initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
      transition={{duration:0.7,delay:i*0.15,ease:[0.16,1,0.3,1]}}
      style={{rotateX:rotX,rotateY:rotY,transformStyle:'preserve-3d',perspective:900}}
      className="group"
    >
      <div style={{position:'relative',borderRadius:'14px',border:'1px solid rgba(99,102,241,0.12)',background:'rgba(15,23,42,0.7)',backdropFilter:'blur(12px)',overflow:'hidden',transition:'border-color 0.4s,box-shadow 0.4s'}}
        onMouseEnter={e=>{(e.currentTarget as HTMLDivElement).style.borderColor='rgba(56,189,248,0.35)';(e.currentTarget as HTMLDivElement).style.boxShadow='0 24px 70px rgba(0,0,0,0.5)';}}
        onMouseLeave={e=>{(e.currentTarget as HTMLDivElement).style.borderColor='rgba(99,102,241,0.12)';(e.currentTarget as HTMLDivElement).style.boxShadow='none';}}
      >
        <motion.div style={{background:glow,position:'absolute',inset:0,pointerEvents:'none',zIndex:1,opacity:0,transition:'opacity 0.4s'}} className="group-hover:opacity-100" />
        <motion.div style={{position:'absolute',top:0,left:0,right:0,height:'2px',background:'linear-gradient(90deg,transparent,#6366f1,#38bdf8,transparent)',transform:'scaleX(0)',transformOrigin:'left'}}
          whileHover={{scaleX:1}} transition={{duration:0.5}}
          className="peer"
        />
        <div style={{position:'relative',zIndex:2,padding:'2rem'}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',marginBottom:'1.2rem'}}>
            <div>
              <p style={{fontFamily:'var(--font-mono)',fontSize:'0.62rem',color:'rgba(100,116,139,0.6)',letterSpacing:'0.2em',textTransform:'uppercase',marginBottom:'0.4rem'}}>Project {String(i+1).padStart(2,'0')} · {p.date}</p>
              <h3 style={{fontFamily:'var(--font-display)',fontSize:'1.3rem',fontWeight:700,letterSpacing:'-0.02em',color:'#f8fafc',transition:'color 0.3s'}}
                onMouseEnter={e=>(e.currentTarget as HTMLHeadingElement).style.color='#38bdf8'}
                onMouseLeave={e=>(e.currentTarget as HTMLHeadingElement).style.color='#f8fafc'}
              >{p.title}</h3>
            </div>
            <div style={{display:'flex',gap:'0.4rem'}}>
              {p.github && <motion.a href={p.github} target="_blank" rel="noopener noreferrer"
                whileHover={{scale:1.15,rotate:6,boxShadow:'0 0 16px rgba(99,102,241,0.35)'}} whileTap={{scale:0.9}}
                style={{width:36,height:36,display:'flex',alignItems:'center',justifyContent:'center',border:'1px solid rgba(99,102,241,0.2)',borderRadius:'8px',color:'rgba(148,163,184,0.6)',background:'rgba(99,102,241,0.05)',textDecoration:'none',transition:'all 0.25s'}}
              ><Github size={15}/></motion.a>}
              <motion.div whileHover={{scale:1.15,rotate:-6}} style={{width:36,height:36,display:'flex',alignItems:'center',justifyContent:'center',border:'1px solid rgba(99,102,241,0.1)',borderRadius:'8px',color:'rgba(100,116,139,0.4)',background:'rgba(99,102,241,0.02)'}}>
                <ExternalLink size={15}/>
              </motion.div>
            </div>
          </div>
          <div style={{display:'flex',flexWrap:'wrap',gap:'0.35rem',marginBottom:'1.2rem'}}>
            {tech.map((t,j)=>(
              <motion.span key={j} initial={{opacity:0,scale:0.7}} whileInView={{opacity:1,scale:1}} transition={{delay:0.3+j*0.05}} whileHover={{y:-2,scale:1.05}}
                style={{fontFamily:'var(--font-mono)',fontSize:'0.65rem',padding:'0.18rem 0.55rem',background:'rgba(56,189,248,0.06)',border:'1px solid rgba(56,189,248,0.15)',color:'rgba(56,189,248,0.8)',borderRadius:'4px',transition:'all 0.2s'}}
              >{t}</motion.span>
            ))}
          </div>
          <ul style={{display:'flex',flexDirection:'column',gap:'0.6rem',marginBottom:'1.5rem'}}>
            {p.bullets.map((b,j)=>(
              <motion.li key={j} initial={{opacity:0,x:-8}} whileInView={{opacity:1,x:0}} transition={{delay:0.4+j*0.08}}
                style={{display:'flex',alignItems:'flex-start',gap:'0.6rem',fontSize:'0.87rem',color:'rgba(148,163,184,0.75)',lineHeight:1.75,fontWeight:300}}
              >
                <span style={{width:5,height:5,borderRadius:'50%',background:'#38bdf8',marginTop:'0.6rem',flexShrink:0}}/>
                {b}
              </motion.li>
            ))}
          </ul>
        </div>
        <div style={{position:'relative',zIndex:2,padding:'0.75rem 2rem',borderTop:'1px solid rgba(99,102,241,0.08)',background:'rgba(3,7,18,0.5)',display:'flex',justifyContent:'flex-end'}}>
          <a href={p.github} target="_blank" rel="noopener noreferrer"
            style={{fontFamily:'var(--font-mono)',fontSize:'0.7rem',color:'rgba(148,163,184,0.5)',textDecoration:'none',display:'flex',alignItems:'center',gap:'0.3rem',transition:'color 0.2s'}}
            onMouseEnter={e=>(e.currentTarget as HTMLAnchorElement).style.color='#38bdf8'}
            onMouseLeave={e=>(e.currentTarget as HTMLAnchorElement).style.color='rgba(148,163,184,0.5)'}
          >
            View Source →
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" style={{padding:'8rem 4rem',maxWidth:'1400px',margin:'0 auto',position:'relative',zIndex:1}}>
      <SectionHeader num="02" title="Projects" />
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(480px,1fr))',gap:'1.5rem'}}>
        {resumeData.projects.map((p,i)=><Card key={i} p={p} i={i}/>)}
      </div>
    </section>
  );
}
