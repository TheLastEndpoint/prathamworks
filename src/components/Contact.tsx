import { motion } from 'motion/react';
import { resumeData } from '../data';
import { Mail, Github, Linkedin, Phone, Download, ArrowUpRight } from 'lucide-react';
import { SectionHeader } from './Experience';

export default function Contact() {
  const { email, linkedin, github, phone } = resumeData.personalInformation.contact;

  const links = [
    { href:`mailto:${email}`, icon:<Mail size={17}/>, label:email, sub:'Email', color:'#6366f1' },
    { href:`tel:+91${phone}`, icon:<Phone size={17}/>, label:`+91 ${phone}`, sub:'Phone', color:'#38bdf8' },
    { href:linkedin, icon:<Linkedin size={17}/>, label:'linkedin.com/in/prathammishra43', sub:'LinkedIn', color:'#818cf8', target:'_blank' },
    { href:github, icon:<Github size={17}/>, label:'github.com/TheLastEndpoint', sub:'GitHub', color:'#a78bfa', target:'_blank' },
  ];

  return (
    <section id="contact" style={{padding:'8rem 4rem',maxWidth:'1300px',margin:'0 auto',position:'relative',zIndex:1}}>
      <SectionHeader num="06" title="Let's Connect" />
      <div style={{display:'grid',gridTemplateColumns:'1.3fr 1fr',gap:'5rem',alignItems:'start'}}>
        <div>
          <motion.p initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.6}}
            style={{fontSize:'1rem',color:'rgba(148,163,184,0.7)',lineHeight:1.85,marginBottom:'2.5rem',fontWeight:300,maxWidth:'450px'}}
          >Actively looking for backend developer roles. Whether you have a question or just want to say hi — I respond fast.</motion.p>

          <div style={{display:'flex',flexDirection:'column',gap:'0.6rem',marginBottom:'1.5rem'}}>
            {links.map(({href,icon,label,sub,color,target},i)=>(
              <motion.a key={i} href={href} target={target} rel={target?'noopener noreferrer':undefined}
                initial={{opacity:0,x:-16}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:i*0.08,duration:0.6,ease:[0.16,1,0.3,1]}}
                whileHover={{x:8}} style={{display:'flex',alignItems:'center',gap:'0.9rem',padding:'0.9rem 1.1rem',borderRadius:'10px',border:'1px solid rgba(99,102,241,0.1)',background:'rgba(15,23,42,0.5)',backdropFilter:'blur(10px)',textDecoration:'none',transition:'all 0.3s cubic-bezier(0.16,1,0.3,1)',position:'relative',overflow:'hidden'}}
                onMouseEnter={e=>{(e.currentTarget as HTMLAnchorElement).style.borderColor=`${color}50`;}}
                onMouseLeave={e=>{(e.currentTarget as HTMLAnchorElement).style.borderColor='rgba(99,102,241,0.1)';}}
              >
                <motion.div style={{position:'absolute',left:0,top:0,bottom:0,width:'2px',background:color,scaleY:0,transformOrigin:'top'}}
                  whileHover={{scaleY:1}} transition={{duration:0.3}}
                />
                <div style={{width:36,height:36,borderRadius:'8px',display:'flex',alignItems:'center',justifyContent:'center',background:`${color}14`,border:`1px solid ${color}28`,color,flexShrink:0,transition:'all 0.3s'}}>{icon}</div>
                <div style={{flex:1,minWidth:0}}>
                  <p style={{fontFamily:'var(--font-mono)',fontSize:'0.78rem',color:'rgba(248,250,252,0.85)',marginBottom:'0.1rem',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{label}</p>
                  <p style={{fontFamily:'var(--font-mono)',fontSize:'0.62rem',color:'rgba(100,116,139,0.5)'}}>{sub}</p>
                </div>
                <ArrowUpRight size={15} style={{color:'rgba(100,116,139,0.4)',flexShrink:0,transition:'all 0.25s'}}/>
              </motion.a>
            ))}
          </div>

          {/* Resume download — prominent */}
          <motion.a href="/Resi.pdf" download="Pratham_Mishra_Resume.pdf"
            initial={{opacity:0,x:-16}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{delay:0.4,duration:0.6,ease:[0.16,1,0.3,1]}}
            whileHover={{x:8,boxShadow:'0 8px 30px rgba(52,211,153,0.18)'}}
            style={{display:'flex',alignItems:'center',gap:'0.9rem',padding:'1rem 1.25rem',borderRadius:'10px',border:'1px solid rgba(52,211,153,0.25)',background:'rgba(52,211,153,0.05)',textDecoration:'none',transition:'all 0.3s cubic-bezier(0.16,1,0.3,1)',position:'relative',overflow:'hidden'}}
            onMouseEnter={e=>{(e.currentTarget as HTMLAnchorElement).style.borderColor='rgba(52,211,153,0.5)';(e.currentTarget as HTMLAnchorElement).style.background='rgba(52,211,153,0.08)';}}
            onMouseLeave={e=>{(e.currentTarget as HTMLAnchorElement).style.borderColor='rgba(52,211,153,0.25)';(e.currentTarget as HTMLAnchorElement).style.background='rgba(52,211,153,0.05)';}}
          >
            <motion.div style={{position:'absolute',left:0,top:0,bottom:0,width:'2px',background:'#34d399',scaleY:0,transformOrigin:'top'}} whileHover={{scaleY:1}} transition={{duration:0.3}}/>
            <div style={{width:36,height:36,borderRadius:'8px',display:'flex',alignItems:'center',justifyContent:'center',background:'rgba(52,211,153,0.12)',border:'1px solid rgba(52,211,153,0.25)',color:'#34d399',flexShrink:0}}>
              <Download size={17}/>
            </div>
            <div style={{flex:1}}>
              <p style={{fontWeight:500,color:'rgba(52,211,153,0.9)',fontSize:'0.85rem',marginBottom:'0.1rem'}}>Download Resume / CV</p>
              <p style={{fontFamily:'var(--font-mono)',fontSize:'0.62rem',color:'rgba(100,116,139,0.5)'}}>Pratham_Mishra_Resume.pdf</p>
            </div>
            <Download size={15} style={{color:'rgba(52,211,153,0.5)',flexShrink:0}}/>
          </motion.a>
        </div>

        {/* Card */}
        <motion.div initial={{opacity:0,x:30}} whileInView={{opacity:1,x:0}} viewport={{once:true}} transition={{duration:0.7,ease:[0.16,1,0.3,1]}}
          style={{padding:'2.5rem',borderRadius:'16px',border:'1px solid rgba(99,102,241,0.15)',background:'rgba(15,23,42,0.8)',backdropFilter:'blur(16px)',position:'relative',overflow:'hidden'}}
        >
          <div style={{position:'absolute',top:0,right:0,width:180,height:180,background:'radial-gradient(circle,rgba(99,102,241,0.08),transparent 70%)',pointerEvents:'none'}}/>
          <div style={{position:'relative'}}>
            <div style={{width:56,height:56,borderRadius:'14px',background:'linear-gradient(135deg,rgba(99,102,241,0.3),rgba(56,189,248,0.2))',border:'1px solid rgba(99,102,241,0.3)',display:'flex',alignItems:'center',justifyContent:'center',fontFamily:'var(--font-display)',fontWeight:700,fontSize:'1.1rem',color:'#f8fafc',marginBottom:'1.25rem'}}>PM</div>
            <h3 style={{fontFamily:'var(--font-display)',fontSize:'1.3rem',fontWeight:700,letterSpacing:'-0.02em',color:'#f8fafc',marginBottom:'0.25rem'}}>Pratham Mishra</h3>
            <p style={{fontFamily:'var(--font-mono)',fontSize:'0.72rem',color:'rgba(99,102,241,0.7)',marginBottom:'2rem'}}>Backend Developer · Java & Spring Boot</p>

            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'1px',background:'rgba(99,102,241,0.08)',borderRadius:'8px',overflow:'hidden',marginBottom:'1.5rem'}}>
              {[['2+','Projects'],['6+','Certs'],['7.8','CGPA'],['<200ms','API Speed']].map(([v,l])=>(
                <div key={l} style={{padding:'0.9rem',textAlign:'center',background:'rgba(15,23,42,0.8)'}}>
                  <div style={{fontFamily:'var(--font-display)',fontSize:'1.2rem',fontWeight:700,color:'#6366f1',letterSpacing:'-0.03em'}}>{v}</div>
                  <div style={{fontFamily:'var(--font-mono)',fontSize:'0.58rem',color:'rgba(100,116,139,0.6)',textTransform:'uppercase',letterSpacing:'0.1em',marginTop:'0.15rem'}}>{l}</div>
                </div>
              ))}
            </div>

            <div style={{display:'flex',gap:'0.6rem',marginBottom:'0.6rem'}}>
              <motion.a href={linkedin} target="_blank" rel="noopener noreferrer" whileHover={{scale:1.03}} whileTap={{scale:0.97}}
                style={{flex:1,padding:'0.7rem',background:'#6366f1',color:'#fff',borderRadius:'8px',fontWeight:500,fontSize:'0.85rem',textAlign:'center',textDecoration:'none',display:'flex',alignItems:'center',justifyContent:'center',gap:'0.4rem'}}
              ><Linkedin size={14}/> LinkedIn</motion.a>
              <motion.a href={github} target="_blank" rel="noopener noreferrer" whileHover={{scale:1.03}} whileTap={{scale:0.97}}
                style={{flex:1,padding:'0.7rem',border:'1px solid rgba(99,102,241,0.25)',color:'rgba(248,250,252,0.8)',borderRadius:'8px',fontWeight:500,fontSize:'0.85rem',textAlign:'center',textDecoration:'none',display:'flex',alignItems:'center',justifyContent:'center',gap:'0.4rem',background:'transparent'}}
              ><Github size={14}/> GitHub</motion.a>
            </div>
            <motion.a href="/Resi.pdf" download="Pratham_Mishra_Resume.pdf" whileHover={{scale:1.02}} whileTap={{scale:0.97}}
              style={{display:'flex',alignItems:'center',justifyContent:'center',gap:'0.5rem',padding:'0.7rem',border:'1px solid rgba(52,211,153,0.3)',color:'#34d399',borderRadius:'8px',fontWeight:500,fontSize:'0.85rem',textDecoration:'none',background:'transparent',transition:'all 0.25s',width:'100%'}}
              onMouseEnter={e=>(e.currentTarget as HTMLAnchorElement).style.background='rgba(52,211,153,0.07)'}
              onMouseLeave={e=>(e.currentTarget as HTMLAnchorElement).style.background='transparent'}
            ><Download size={14}/> Download Resume</motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
