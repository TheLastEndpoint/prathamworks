import { motion } from 'motion/react';
import { resumeData } from '../data';
import { CheckCircle2 } from 'lucide-react';
import { SectionHeader } from './Experience';

const ICONS = ['☕','⚡','🗄️','🏛️','🤖'];

export default function Certifications() {
  return (
    <section id="certifications" style={{padding:'8rem 4rem',maxWidth:'1100px',margin:'0 auto',position:'relative',zIndex:1}}>
      <SectionHeader num="04" title="Certifications" />
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(320px,1fr))',gap:'0.75rem'}}>
        {resumeData.certifications.map((cert,i)=>{
          const [name,platform] = cert.split(' — ');
          return (
            <motion.div key={i}
              initial={{opacity:0,x:i%2===0?-20:20}} whileInView={{opacity:1,x:0}} viewport={{once:true}}
              transition={{duration:0.6,delay:i*0.07,ease:[0.16,1,0.3,1]}}
              whileHover={{x:6,boxShadow:'0 8px 30px rgba(0,0,0,0.3)'}}
              style={{display:'flex',alignItems:'center',gap:'0.9rem',padding:'1.1rem 1.25rem',borderRadius:'10px',border:'1px solid rgba(99,102,241,0.1)',background:'rgba(15,23,42,0.5)',backdropFilter:'blur(10px)',transition:'all 0.3s cubic-bezier(0.16,1,0.3,1)',position:'relative',overflow:'hidden'}}
              onMouseEnter={e=>{(e.currentTarget as HTMLDivElement).style.borderColor='rgba(99,102,241,0.35)';}}
              onMouseLeave={e=>{(e.currentTarget as HTMLDivElement).style.borderColor='rgba(99,102,241,0.1)';}}
            >
              <motion.div style={{position:'absolute',left:0,top:0,bottom:0,width:'2px',background:'linear-gradient(to bottom,#6366f1,#38bdf8)',transform:'scaleY(0)',transformOrigin:'top'}}
                whileHover={{scaleY:1}} transition={{duration:0.3}}
              />
              <div style={{width:36,height:36,borderRadius:'8px',background:'rgba(99,102,241,0.08)',border:'1px solid rgba(99,102,241,0.15)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'1rem',flexShrink:0}}>{ICONS[i]||'🏆'}</div>
              <div style={{flex:1,minWidth:0}}>
                <p style={{fontSize:'0.82rem',fontWeight:500,color:'rgba(248,250,252,0.9)',lineHeight:1.4,marginBottom:'0.2rem'}}>{name}</p>
                <p style={{fontFamily:'var(--font-mono)',fontSize:'0.65rem',color:'rgba(100,116,139,0.6)'}}>{platform}</p>
              </div>
              <CheckCircle2 size={16} style={{color:'rgba(52,211,153,0.5)',flexShrink:0,transition:'color 0.3s'}}
                onMouseEnter={e=>(e.currentTarget as SVGSVGElement).style.color='#34d399'}
                onMouseLeave={e=>(e.currentTarget as SVGSVGElement).style.color='rgba(52,211,153,0.5)'}
              />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
