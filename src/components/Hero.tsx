import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { resumeData } from '../data';
import { ArrowDown, Download, Github, Linkedin, Mail } from 'lucide-react';

const ROLES = ['Backend Developer','Java 17 Specialist','Spring Boot Expert','API Architect','Database Designer'];
const SCRAMBLE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%&*01';

function useScramble(target: string, active: boolean) {
  const [text, setText] = useState('');
  useEffect(() => {
    if (!active) return;
    let i = 0;
    const iv = setInterval(() => {
      setText(target.split('').map((c,j) => {
        if(c===' ') return ' ';
        if(j < i) return target[j];
        return SCRAMBLE_CHARS[Math.floor(Math.random()*SCRAMBLE_CHARS.length)];
      }).join(''));
      i += 0.7;
      if(i >= target.length) { setText(target); clearInterval(iv); }
    }, 38);
    return () => clearInterval(iv);
  }, [target, active]);
  return text || target;
}

function TypeWriter() {
  const [ri, setRi] = useState(0);
  const [ci, setCi] = useState(0);
  const [del, setDel] = useState(false);
  const [shown, setShown] = useState('');
  useEffect(() => {
    const cur = ROLES[ri];
    const delay = del ? 45 : ci===cur.length ? 2000 : 80;
    const t = setTimeout(() => {
      if(!del && ci<cur.length) { setCi(c=>c+1); setShown(cur.slice(0,ci+1)); }
      else if(!del) setDel(true);
      else if(del && ci>0) { setCi(c=>c-1); setShown(cur.slice(0,ci-1)); }
      else { setDel(false); setRi(r=>(r+1)%ROLES.length); }
    }, delay);
    return () => clearTimeout(t);
  }, [ci, del, ri]);
  return <span style={{color:'transparent',backgroundClip:'text',WebkitBackgroundClip:'text',backgroundImage:'linear-gradient(135deg,#6366f1,#38bdf8)'}}>{shown}<span style={{opacity:0.7,animation:'blink 0.8s step-end infinite'}}>|</span></span>;
}

function TiltTerminal() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const smx = useSpring(mx,{stiffness:160,damping:18}), smy = useSpring(my,{stiffness:160,damping:18});
  const rotX = useTransform(smy,[-0.5,0.5],['12deg','-12deg']);
  const rotY = useTransform(smx,[-0.5,0.5],['-12deg','12deg']);
  const shine = useTransform([smx,smy],([x,y]:[number,number]) => `radial-gradient(circle at ${(x+.5)*100}% ${(y+.5)*100}%,rgba(255,255,255,0.08),transparent 65%)`);

  const onMove=(e:React.MouseEvent)=>{const r=ref.current!.getBoundingClientRect();mx.set((e.clientX-r.left)/r.width-.5);my.set((e.clientY-r.top)/r.height-.5);};
  const onLeave=()=>{mx.set(0);my.set(0);};

  const termLines = [
    {type:'cmd',text:'cat ./pratham.json'},
    {type:'gap'},
    {type:'kv',key:'"name"',val:'"Pratham Mishra"',vc:'str'},
    {type:'kv',key:'"role"',val:'"Backend Developer"',vc:'str'},
    {type:'kv',key:'"stack"',val:'"Java 17 + Spring Boot 3"',vc:'str'},
    {type:'kv',key:'"database"',val:'"MySQL 8"',vc:'str'},
    {type:'kv',key:'"cloud"',val:'"Docker · AWS · K8s"',vc:'str'},
    {type:'kv',key:'"api_latency"',val:'"< 200ms"',vc:'green'},
    {type:'kv',key:'"auth_bypasses"',val:'0',vc:'green'},
    {type:'kv',key:'"open_to_work"',val:'true',vc:'pink'},
  ];

  return (
    <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}
      style={{rotateX:rotX,rotateY:rotY,transformStyle:'preserve-3d',perspective:1000}}
    >
      <div style={{position:'relative',borderRadius:'14px',overflow:'hidden',background:'rgba(15,23,42,0.9)',border:'1px solid rgba(99,102,241,0.25)',boxShadow:'0 32px 100px rgba(0,0,0,0.7)',backdropFilter:'blur(12px)'}}>
        <motion.div style={{background:shine,position:'absolute',inset:0,borderRadius:'14px',pointerEvents:'none',zIndex:10}} />
        <div style={{display:'flex',alignItems:'center',gap:'0.4rem',padding:'0.75rem 1rem',background:'rgba(3,7,18,0.7)',borderBottom:'1px solid rgba(99,102,241,0.1)'}}>
          {['#FF5F57','#FFBD2E','#28C840'].map(c=><div key={c} style={{width:11,height:11,borderRadius:'50%',background:c}}/>)}
          <span style={{fontFamily:'var(--font-mono)',fontSize:'0.68rem',color:'rgba(100,116,139,0.7)',marginLeft:'0.4rem'}}>pratham@dev ~/profile.json</span>
        </div>
        <div style={{padding:'1.4rem',fontFamily:'var(--font-mono)',fontSize:'0.77rem',lineHeight:2.1,minHeight:280}}>
          {termLines.map((l,i) => (
            <motion.div key={i} initial={{opacity:0,x:-8}} animate={{opacity:1,x:0}} transition={{delay:0.9+i*0.12,duration:0.35}}>
              {l.type==='cmd' && <><span style={{color:'#34d399'}}>❯</span><span style={{color:'rgba(148,163,184,0.8)',marginLeft:'0.5rem'}}>{l.text}</span></>}
              {l.type==='gap' && <span>&nbsp;</span>}
              {l.type==='kv' && <><span style={{color:'#38bdf8'}}>&nbsp;&nbsp;{l.key}</span><span style={{color:'rgba(100,116,139,0.6)'}}>{': '}</span><span style={{color:l.vc==='green'?'#34d399':l.vc==='pink'?'#f472b6':'#fbbf24'}}>{l.val}</span></>}
            </motion.div>
          ))}
          <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:2.6}}><span style={{color:'#34d399'}}>❯</span><span style={{color:'rgba(100,116,139,0.5)',marginLeft:'0.5rem',animation:'blink 1s step-end infinite'}}>█</span></motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const { contact } = resumeData.personalInformation;
  const [go, setGo] = useState(false);
  const first = useScramble('PRATHAM', go);
  const last  = useScramble('MISHRA', go);
  useEffect(() => { const t = setTimeout(()=>setGo(true),600); return ()=>clearTimeout(t); },[]);

  const stats = [['2+','Projects'],['6+','Certifications'],['7.8','CGPA'],['<200ms','API Latency']];

  return (
    <section style={{minHeight:'100vh',display:'grid',gridTemplateColumns:'1fr 1fr',gap:'4rem',alignItems:'center',padding:'8rem 4rem 4rem',maxWidth:'1400px',margin:'0 auto',position:'relative',zIndex:1}}>
      <style>{`@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}`}</style>

      <div>
        <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:0.15,duration:0.7,ease:[0.16,1,0.3,1]}}
          style={{display:'inline-flex',alignItems:'center',gap:'0.5rem',padding:'0.3rem 0.9rem',marginBottom:'2rem',background:'rgba(99,102,241,0.08)',border:'1px solid rgba(99,102,241,0.2)',borderRadius:'100px',fontFamily:'var(--font-mono)',fontSize:'0.68rem',color:'#34d399',letterSpacing:'0.06em'}}
        >
          <span style={{width:6,height:6,borderRadius:'50%',background:'#34d399',animation:'ping 2s ease-in-out infinite'}}/>
          <style>{`@keyframes ping{0%,100%{boxShadow:'0 0 0 0 rgba(52,211,153,0.5)'}50%{boxShadow:'0 0 0 7px rgba(52,211,153,0)'}}`}</style>
          Available for opportunities
        </motion.div>

        <div style={{overflow:'hidden',marginBottom:'0.5rem'}}>
          <motion.h1 initial={{y:80,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:0.25,duration:0.9,ease:[0.16,1,0.3,1]}}
            style={{fontFamily:'var(--font-display)',fontWeight:700,fontSize:'clamp(3.5rem,6vw,6rem)',letterSpacing:'-0.045em',lineHeight:0.9,color:'#f8fafc'}}
          >{first}</motion.h1>
        </div>
        <div style={{overflow:'hidden',marginBottom:'1.5rem'}}>
          <motion.h1 initial={{y:80,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:0.35,duration:0.9,ease:[0.16,1,0.3,1]}}
            style={{fontFamily:'var(--font-display)',fontWeight:700,fontSize:'clamp(3.5rem,6vw,6rem)',letterSpacing:'-0.045em',lineHeight:0.9,color:'transparent',WebkitTextStroke:'2px rgba(99,102,241,0.7)'}}
          >{last}</motion.h1>
        </div>

        <motion.div initial={{opacity:0,x:-16}} animate={{opacity:1,x:0}} transition={{delay:0.5,duration:0.7,ease:[0.16,1,0.3,1]}}
          style={{display:'flex',alignItems:'center',gap:'0.75rem',marginBottom:'1.5rem'}}
        >
          <div style={{width:32,height:'1.5px',background:'linear-gradient(90deg,#6366f1,rgba(99,102,241,0))'}}/>
          <p style={{fontFamily:'var(--font-mono)',fontSize:'0.9rem',color:'rgba(148,163,184,0.9)'}}><TypeWriter /></p>
        </motion.div>

        <motion.p initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:0.62,duration:0.7,ease:[0.16,1,0.3,1]}}
          style={{fontSize:'1rem',color:'rgba(148,163,184,0.75)',lineHeight:1.85,maxWidth:'480px',marginBottom:'2.5rem',fontWeight:300}}
        >
          Results-driven backend developer building <strong style={{color:'rgba(248,250,252,0.9)',fontWeight:500}}>scalable, production-grade</strong> systems with Java 17 & Spring Boot 3. Sub-200ms APIs. Zero auth bypasses.
        </motion.p>

        <motion.div initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{delay:0.75,duration:0.7,ease:[0.16,1,0.3,1]}}
          style={{display:'flex',flexWrap:'wrap',gap:'0.75rem',marginBottom:'3rem'}}
        >
          <motion.button
            onClick={()=>document.getElementById('projects')?.scrollIntoView({behavior:'smooth'})}
            whileHover={{scale:1.03,boxShadow:'0 0 40px rgba(99,102,241,0.35)'}} whileTap={{scale:0.97}}
            style={{display:'flex',alignItems:'center',gap:'0.5rem',padding:'0.8rem 2rem',background:'#6366f1',color:'#fff',border:'none',borderRadius:'6px',fontFamily:'var(--font-body)',fontWeight:500,fontSize:'0.9rem',transition:'box-shadow 0.3s'}}
          >View Projects <ArrowDown size={15}/></motion.button>

          <motion.a href="/Resi.pdf" download="Pratham_Mishra_Resume.pdf"
            whileHover={{scale:1.03,boxShadow:'0 0 25px rgba(52,211,153,0.2)'}} whileTap={{scale:0.97}}
            style={{display:'flex',alignItems:'center',gap:'0.5rem',padding:'0.8rem 2rem',color:'#34d399',border:'1px solid rgba(52,211,153,0.35)',borderRadius:'6px',fontFamily:'var(--font-body)',fontWeight:500,fontSize:'0.9rem',textDecoration:'none',transition:'all 0.3s',background:'transparent'}}
          ><Download size={15}/> Download Resume</motion.a>

          <div style={{display:'flex',gap:'0.5rem'}}>
            {[{href:contact.github,icon:<Github size={17}/>},{href:contact.linkedin,icon:<Linkedin size={17}/>},{href:`mailto:${contact.email}`,icon:<Mail size={17}/>}].map(({href,icon},i)=>(
              <motion.a key={i} href={href} target="_blank" rel="noopener noreferrer"
                whileHover={{scale:1.12,y:-2}} whileTap={{scale:0.93}}
                style={{width:44,height:44,display:'flex',alignItems:'center',justifyContent:'center',border:'1px solid rgba(99,102,241,0.2)',borderRadius:'8px',color:'rgba(148,163,184,0.7)',textDecoration:'none',background:'rgba(99,102,241,0.05)',transition:'all 0.25s'}}
              >{icon}</motion.a>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.95,duration:0.7}}
          style={{display:'flex',gap:'2rem'}}
        >
          {stats.map(([v,l]) => (
            <div key={l} style={{textAlign:'center'}}>
              <div style={{fontFamily:'var(--font-display)',fontSize:'1.5rem',fontWeight:700,color:'#6366f1',letterSpacing:'-0.03em'}}>{v}</div>
              <div style={{fontFamily:'var(--font-mono)',fontSize:'0.6rem',color:'rgba(100,116,139,0.7)',textTransform:'uppercase',letterSpacing:'0.12em',marginTop:'0.2rem'}}>{l}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div initial={{opacity:0,x:60}} animate={{opacity:1,x:0}} transition={{duration:0.9,delay:0.4,ease:[0.16,1,0.3,1]}}>
        <TiltTerminal />
        <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:1.5,duration:0.7}}
          style={{display:'flex',flexWrap:'wrap',gap:'0.4rem',marginTop:'1.2rem',justifyContent:'center'}}
        >
          {['Spring Boot 3','MySQL 8','Docker','AWS','Kubernetes','Hibernate/JPA'].map((t,i) => (
            <motion.span key={t} initial={{opacity:0,scale:0.8}} animate={{opacity:1,scale:1}} transition={{delay:1.6+i*0.07}}
              whileHover={{y:-3,scale:1.06}}
              style={{fontFamily:'var(--font-mono)',fontSize:'0.68rem',padding:'0.2rem 0.65rem',background:'rgba(15,23,42,0.8)',border:'1px solid rgba(99,102,241,0.15)',color:'rgba(148,163,184,0.7)',borderRadius:'100px',transition:'all 0.2s'}}
            >{t}</motion.span>
          ))}
        </motion.div>
      </motion.div>

      <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:2,duration:1}}
        onClick={()=>document.getElementById('experience')?.scrollIntoView({behavior:'smooth'})}
        style={{position:'absolute',bottom:'2rem',left:'50%',transform:'translateX(-50%)',display:'flex',flexDirection:'column',alignItems:'center',gap:'0.4rem',cursor:'pointer'}}
      >
        <span style={{fontFamily:'var(--font-mono)',fontSize:'0.6rem',color:'rgba(100,116,139,0.5)',textTransform:'uppercase',letterSpacing:'0.2em'}}>scroll</span>
        <motion.div animate={{scaleY:[0,1,0],transformOrigin:['top','top','bottom']}} transition={{duration:1.8,repeat:Infinity,ease:'easeInOut'}}
          style={{width:'1px',height:'36px',background:'linear-gradient(to bottom,rgba(99,102,241,0.8),transparent)'}}
        />
      </motion.div>
    </section>
  );
}
