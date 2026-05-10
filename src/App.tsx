import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import AnimatedBackground from './components/AnimatedBackground';
import Splash from './components/Splash';
import Navbar from './components/Navbar';
import Cursor from './components/Cursor';
import Hero from './components/Hero';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Education from './components/Education';
import Contact from './components/Contact';
import { Download } from 'lucide-react';

export default function App() {
  const [splash, setSplash] = useState(true);

  return (
    <div style={{minHeight:'100vh',background:'#030712',color:'#f8fafc',fontFamily:'var(--font-body)'}}>
      <Cursor />
      <AnimatePresence>{splash && <Splash onComplete={()=>setSplash(false)}/>}</AnimatePresence>

      {!splash && <>
        <AnimatedBackground />
        <Navbar />
        <main>
          <Hero />
          <Experience />
          <Projects />
          <Skills />
          <Certifications />
          <Education />
          <Contact />
        </main>

        {/* Floating resume FAB */}
        <motion.a href="/Resi.pdf" download="Pratham_Mishra_Resume.pdf"
          initial={{opacity:0,scale:0,y:20}} animate={{opacity:1,scale:1,y:0}} transition={{delay:2.5,duration:0.5,ease:[0.16,1,0.3,1]}}
          whileHover={{scale:1.08,boxShadow:'0 0 30px rgba(52,211,153,0.35)'}} whileTap={{scale:0.93}}
          style={{position:'fixed',bottom:'1.75rem',right:'1.75rem',zIndex:50,display:'flex',alignItems:'center',gap:'0.5rem',padding:'0.65rem 1.25rem',background:'rgba(15,23,42,0.95)',backdropFilter:'blur(12px)',border:'1px solid rgba(52,211,153,0.35)',borderRadius:'100px',color:'#34d399',fontWeight:500,fontSize:'0.82rem',textDecoration:'none',boxShadow:'0 8px 32px rgba(0,0,0,0.5)'}}
        >
          <Download size={14}/> Resume
        </motion.a>

        <footer style={{position:'relative',zIndex:1,padding:'2rem 4rem',borderTop:'1px solid rgba(99,102,241,0.08)',display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:'1rem'}}>
          <p style={{fontFamily:'var(--font-mono)',fontSize:'0.68rem',color:'rgba(100,116,139,0.5)'}}>© {new Date().getFullYear()} Pratham Mishra · Built with React + Vite + Motion</p>
          <div style={{display:'flex',gap:'1.5rem'}}>
            {[['Resume','/Resi.pdf'],['LinkedIn','https://www.linkedin.com/in/prathammishra43/'],['GitHub','https://github.com/TheLastEndpoint'],['Email','mailto:prathammishra845@gmail.com']].map(([l,h])=>(
              <a key={l} href={h} target={h.startsWith('http')?'_blank':undefined} rel="noopener noreferrer"
                style={{fontFamily:'var(--font-mono)',fontSize:'0.68rem',color:'rgba(100,116,139,0.5)',textDecoration:'none',transition:'color 0.2s'}}
                onMouseEnter={e=>(e.currentTarget as HTMLAnchorElement).style.color='#6366f1'}
                onMouseLeave={e=>(e.currentTarget as HTMLAnchorElement).style.color='rgba(100,116,139,0.5)'}
              >{l}</a>
            ))}
          </div>
        </footer>
      </>}
    </div>
  );
}
