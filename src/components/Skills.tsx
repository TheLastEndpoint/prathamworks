import { motion } from 'motion/react';
import { useRef, useState } from 'react';
import { resumeData } from '../data';
import { SectionHeader } from './Experience';

const ACCENT = ['#6366f1','#38bdf8','#34d399','#f472b6','#fbbf24'];

function SkillCard({ cat, i }: { cat: typeof resumeData.technicalSkills[0]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({x:0,y:0,shine:{x:50,y:50}});
  const color = ACCENT[i % ACCENT.length];

  const onMove=(e:React.MouseEvent)=>{
    const r=ref.current!.getBoundingClientRect();
    const x=(e.clientX-r.left)/r.width-.5;
    const y=(e.clientY-r.top)/r.height-.5;
    setTilt({x:y*-14,y:x*14,shine:{x:(e.clientX-r.left)/r.width*100,y:(e.clientY-r.top)/r.height*100}});
  };
  const onLeave=()=>setTilt({x:0,y:0,shine:{x:50,y:50}});

  return (
    <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}
      initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true}}
      transition={{delay:i*0.08,duration:0.6,ease:[0.16,1,0.3,1]}}
      style={{transform:`perspective(700px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,transition:'transform 0.15s ease-out',transformStyle:'preserve-3d'}}
    >
      <div style={{position:'relative',padding:'1.75rem',borderRadius:'12px',border:'1px solid rgba(99,102,241,0.1)',background:'rgba(15,23,42,0.6)',backdropFilter:'blur(12px)',overflow:'hidden',transition:'border-color 0.3s,box-shadow 0.3s'}}
        onMouseEnter={e=>{(e.currentTarget as HTMLDivElement).style.borderColor=`${color}40`;(e.currentTarget as HTMLDivElement).style.boxShadow=`0 12px 40px rgba(0,0,0,0.4)`;}}
        onMouseLeave={e=>{(e.currentTarget as HTMLDivElement).style.borderColor='rgba(99,102,241,0.1)';(e.currentTarget as HTMLDivElement).style.boxShadow='none';}}
      >
        <div style={{position:'absolute',inset:0,background:`radial-gradient(circle at ${tilt.shine.x}% ${tilt.shine.y}%,${color}0D,transparent 65%)`,pointerEvents:'none'}}/>
        <div style={{position:'absolute',top:0,left:0,right:0,height:'2px',background:`linear-gradient(90deg,transparent,${color},transparent)`,opacity:0.6}}/>
        <div style={{display:'flex',alignItems:'center',gap:'0.6rem',marginBottom:'1.25rem'}}>
          <div style={{width:8,height:8,borderRadius:'50%',background:color,boxShadow:`0 0 10px ${color}80`}}/>
          <h3 style={{fontFamily:'var(--font-display)',fontSize:'0.95rem',fontWeight:600,color:'#f8fafc',letterSpacing:'-0.01em'}}>{cat.category}</h3>
        </div>
        <div style={{display:'flex',flexWrap:'wrap',gap:'0.4rem'}}>
          {cat.skills.map((sk,j)=>(
            <motion.span key={j} initial={{opacity:0,scale:0.7}} whileInView={{opacity:1,scale:1}} transition={{delay:0.2+j*0.05}}
              whileHover={{y:-3,scale:1.07,borderColor:`${color}60`,color:'#f8fafc'}}
              style={{fontFamily:'var(--font-mono)',fontSize:'0.7rem',padding:'0.25rem 0.65rem',background:'rgba(3,7,18,0.6)',border:'1px solid rgba(99,102,241,0.12)',color:'rgba(148,163,184,0.7)',borderRadius:'4px',transition:'all 0.2s'}}
            >{sk}</motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" style={{padding:'8rem 4rem',maxWidth:'1400px',margin:'0 auto',position:'relative',zIndex:1}}>
      <SectionHeader num="03" title="Technical Skills" />
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))',gap:'1.25rem'}}>
        {resumeData.technicalSkills.map((cat,i)=><SkillCard key={i} cat={cat} i={i}/>)}
      </div>
    </section>
  );
}
