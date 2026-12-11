import {useEffect,useState} from 'react';import {motion,AnimatePresence} from 'framer-motion';
export default function Intro(){
 const skip=typeof window!=='undefined'&&(sessionStorage.getItem('mma_intro')||matchMedia('(prefers-reduced-motion: reduce)').matches);
 const [show,setShow]=useState(!skip);
 useEffect(()=>{if(!show)return;sessionStorage.setItem('mma_intro','1');const t=setTimeout(()=>setShow(false),2400);return()=>clearTimeout(t)},[show]);
 return <AnimatePresence>{show&&<motion.div className="intro" exit={{opacity:0,scale:1.08}} transition={{duration:.7}} onClick={()=>setShow(false)} role="presentation">
  {Array.from({length:14}).map((_,i)=><motion.span key={i} className="petal" style={{left:`${(i*37)%95}%`,top:`${(i*53)%90}%`,width:10+i%4*6,height:10+i%4*6}} animate={{y:[0,-30,0],opacity:[0,.7,0]}} transition={{duration:2.4,delay:i*.1,repeat:Infinity}}/>)}
  <div><motion.img src="/logo.jpg" alt="Maithili Makeup Artist logo" initial={{scale:.5,opacity:0,rotate:-8}} animate={{scale:1,opacity:1,rotate:0}} transition={{duration:1,ease:'easeOut'}}/>
  <motion.h1 style={{marginTop:24,letterSpacing:'.28em',fontSize:'clamp(1.2rem,4vw,1.9rem)'}} initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{delay:.9,duration:.8}}>MAITHILI MAKEUP ARTIST</motion.h1>
  <motion.p className="script" style={{fontSize:'1.8rem'}} initial={{opacity:0}} animate={{opacity:1}} transition={{delay:1.4}}>Your Beauty, Your Style</motion.p></div></motion.div>}</AnimatePresence>;}
