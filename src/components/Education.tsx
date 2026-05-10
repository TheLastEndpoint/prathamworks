import { motion } from 'motion/react';
import { resumeData } from '../data';
import { GraduationCap, BookOpen } from 'lucide-react';
import { SectionHeader } from './Experience';

const courses = ['Data Structures & Algorithms','DBMS','Operating Systems','Computer Networks','Software Engineering','OOP with Java'];

export default function Education() {
  return (
    <section id="education" style={{padding:'8rem 4rem',maxWidth:'1100px',margin:'0 auto',position:'relative',zIndex:1}}>
      <SectionHeader num="05" title="Education" />
      {resumeData.education.map((edu,i)=>(
        <motion.div key={i} initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.7,ease:[0.16,1,0.3,1]}}
          style={{padding:'2.5rem',borderRadius:'14px',border:'1px solid rgba(99,102,241,0.15)',background:'rgba(15,23,42,0.7)',backdropFilter:'blur(12px)',position:'relative',overflow:'hidden',transition:'border-color 0.3s'}}
          onMouseEnter={e=>(e.currentTarget as HTMLDivElement).style.borderColor='rgba(99,102,241,0.35)'}
          onMouseLeave={e=>(e.currentTarget as HTMLDivElement).style.borderColor='rgba(99,102,241,0.15)'}
        >
          <div style={{position:'absolute',top:0,right:0,width:200,height:200,background:'radial-gradient(circle,rgba(99,102,241,0.07),transparent 70%)',pointerEvents:'none'}}/>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',flexWrap:'wrap',gap:'1rem',marginBottom:'2rem'}}>
            <div style={{display:'flex',alignItems:'flex-start',gap:'1rem'}}>
              <div style={{width:48,height:48,borderRadius:'10px',background:'rgba(99,102,241,0.1)',border:'1px solid rgba(99,102,241,0.2)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                <GraduationCap size={22} style={{color:'#6366f1'}}/>
              </div>
              <div>
                <h3 style={{fontFamily:'var(--font-display)',fontSize:'1.3rem',fontWeight:700,letterSpacing:'-0.02em',color:'#f8fafc',marginBottom:'0.3rem'}}>{edu.institution}</h3>
                <p style={{color:'rgba(99,102,241,0.8)',fontSize:'0.9rem',marginBottom:'0.2rem',fontWeight:300}}>{edu.degree}</p>
                <p style={{fontFamily:'var(--font-mono)',fontSize:'0.68rem',color:'rgba(100,116,139,0.6)'}}>CGPA: 7.8 / 10.0</p>
              </div>
            </div>
            <motion.div whileHover={{scale:1.04}} style={{padding:'0.4rem 1rem',background:'rgba(99,102,241,0.08)',border:'1px solid rgba(99,102,241,0.2)',borderRadius:'100px',fontFamily:'var(--font-mono)',fontSize:'0.72rem',color:'rgba(148,163,184,0.7)',whiteSpace:'nowrap'}}>{edu.date}</motion.div>
          </div>
          <div style={{display:'flex',alignItems:'center',gap:'0.5rem',marginBottom:'0.75rem'}}>
            <BookOpen size={14} style={{color:'rgba(100,116,139,0.5)'}}/>
            <p style={{fontFamily:'var(--font-mono)',fontSize:'0.65rem',color:'rgba(100,116,139,0.5)',textTransform:'uppercase',letterSpacing:'0.15em'}}>Relevant Coursework</p>
          </div>
          <div style={{display:'flex',flexWrap:'wrap',gap:'0.4rem'}}>
            {courses.map((c,j)=>(
              <motion.span key={j} initial={{opacity:0,scale:0.8}} whileInView={{opacity:1,scale:1}} transition={{delay:0.3+j*0.06}} whileHover={{y:-2,scale:1.06}}
                style={{fontFamily:'var(--font-mono)',fontSize:'0.68rem',padding:'0.25rem 0.65rem',background:'rgba(3,7,18,0.6)',border:'1px solid rgba(99,102,241,0.1)',color:'rgba(148,163,184,0.65)',borderRadius:'4px',transition:'all 0.2s'}}
              >{c}</motion.span>
            ))}
          </div>
        </motion.div>
      ))}
    </section>
  );
}
