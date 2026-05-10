import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { resumeData } from '../data';
import { ChevronDown } from 'lucide-react';

function SectionHeader({ num, title }: { num: string; title: string }) {
  return (
    <motion.div initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.7,ease:[0.16,1,0.3,1]}} style={{marginBottom:'4rem'}}>
      <div style={{display:'flex',alignItems:'center',gap:'1rem',marginBottom:'0.5rem'}}>
        <span style={{fontFamily:'var(--font-mono)',fontSize:'0.65rem',color:'rgba(99,102,241,0.6)',letterSpacing:'0.2em',textTransform:'uppercase'}}>{num}</span>
        <div style={{flex:1,height:'1px',background:'linear-gradient(90deg,rgba(99,102,241,0.3),transparent)'}}/>
      </div>
      <h2 style={{fontFamily:'var(--font-display)',fontSize:'clamp(2rem,4vw,3rem)',fontWeight:700,letterSpacing:'-0.04em',color:'#f8fafc'}}>{title}</h2>
    </motion.div>
  );
}

export { SectionHeader };

export default function Experience() {
  const [open, setOpen] = useState<number|null>(0);
  return (
    <section id="experience" style={{padding:'8rem 4rem',maxWidth:'1100px',margin:'0 auto',position:'relative',zIndex:1}}>
      <SectionHeader num="01" title="Experience" />
      <div style={{display:'flex',flexDirection:'column',gap:'1rem'}}>
        {resumeData.experience.map((exp,i) => (
          <motion.div key={i} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*0.1,duration:0.6,ease:[0.16,1,0.3,1]}}>
            <div style={{border:`1px solid ${open===i?'rgba(99,102,241,0.4)':'rgba(99,102,241,0.1)'}`,borderRadius:'12px',overflow:'hidden',background:open===i?'rgba(15,23,42,0.8)':'rgba(15,23,42,0.4)',backdropFilter:'blur(12px)',transition:'all 0.4s cubic-bezier(0.16,1,0.3,1)',boxShadow:open===i?'0 0 40px rgba(99,102,241,0.08)':'none'}}>
              <motion.button whileHover={{backgroundColor:'rgba(99,102,241,0.04)'}} onClick={()=>setOpen(open===i?null:i)}
                style={{width:'100%',textAlign:'left',padding:'2rem',display:'flex',alignItems:'flex-start',justifyContent:'space-between',gap:'1rem',background:'none',border:'none',color:'inherit',transition:'background 0.3s'}}
              >
                <div>
                  <h3 style={{fontFamily:'var(--font-display)',fontSize:'1.4rem',fontWeight:700,letterSpacing:'-0.02em',color:'#f8fafc',marginBottom:'0.5rem'}}>{exp.role}</h3>
                  <div style={{display:'flex',flexWrap:'wrap',gap:'0.75rem',alignItems:'center'}}>
                    <span style={{fontFamily:'var(--font-mono)',fontSize:'0.72rem',color:'#6366f1'}}>{exp.title}</span>
                    <span style={{color:'rgba(99,102,241,0.3)'}}>·</span>
                    <span style={{fontFamily:'var(--font-mono)',fontSize:'0.72rem',color:'rgba(148,163,184,0.5)'}}>{exp.date}</span>
                  </div>
                </div>
                <motion.div animate={{rotate:open===i?180:0}} transition={{duration:0.3,ease:[0.16,1,0.3,1]}}
                  style={{width:32,height:32,border:'1px solid rgba(99,102,241,0.2)',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',color:'rgba(148,163,184,0.5)',flexShrink:0}}
                >
                  <ChevronDown size={16}/>
                </motion.div>
              </motion.button>
              <AnimatePresence>
                {open===i && (
                  <motion.div initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}} transition={{duration:0.4,ease:[0.16,1,0.3,1]}}>
                    <div style={{padding:'0 2rem 2rem'}}>
                      <div style={{display:'flex',flexWrap:'wrap',gap:'0.4rem',marginBottom:'1.5rem'}}>
                        {exp.stack.split(', ').map((t,j)=>(
                          <motion.span key={j} initial={{opacity:0,scale:0.8}} animate={{opacity:1,scale:1}} transition={{delay:j*0.05}}
                            style={{fontFamily:'var(--font-mono)',fontSize:'0.68rem',padding:'0.2rem 0.6rem',background:'rgba(99,102,241,0.1)',border:'1px solid rgba(99,102,241,0.2)',color:'#818cf8',borderRadius:'4px'}}
                          >{t}</motion.span>
                        ))}
                      </div>
                      <ul style={{display:'flex',flexDirection:'column',gap:'0.75rem'}}>
                        {exp.bullets.map((b,j)=>(
                          <motion.li key={j} initial={{opacity:0,x:-12}} animate={{opacity:1,x:0}} transition={{delay:j*0.1}}
                            style={{display:'flex',alignItems:'flex-start',gap:'0.75rem',fontSize:'0.9rem',color:'rgba(148,163,184,0.8)',lineHeight:1.75,fontWeight:300}}
                          >
                            <span style={{width:6,height:6,borderRadius:'50%',background:'#6366f1',marginTop:'0.55rem',flexShrink:0,boxShadow:'0 0 8px rgba(99,102,241,0.5)'}}/>
                            {b}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
