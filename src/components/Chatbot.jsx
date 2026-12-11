import {useEffect,useRef,useState} from 'react';import {motion,AnimatePresence} from 'framer-motion';import {Link} from 'react-router-dom';
import {SITE,CATEGORIES} from '../data/site';import {quickWa} from '../utils/whatsapp';
const Q=['I want bridal makeup','I want bridal mehendi','What are your packages?','I want to book an appointment','What parlour services do you provide?','How can I contact Maithili?'];
const list=id=>CATEGORIES.find(c=>c.id===id).items.join(', ');
// FAQ engine (stage 1). Stage 2 adds the backend AI endpoint; this stays as the fallback. Never invents prices/availability.
function answer(q){const s=q.toLowerCase();
 if(/bridal.*mehendi|mehendi|mehndi|henna/.test(s))return `We offer: ${list('mehendi')}.\nPricing is confirmed personally — tap WhatsApp below.`;
 if(/bridal|makeup|airbrush|hd/.test(s))return `Makeup services: ${list('makeup')}.\nPricing and dates are confirmed on WhatsApp.`;
 if(/hair/.test(s))return `Hair services: ${list('hair')}.`;
 if(/facial|skin|glow/.test(s))return `Skin & facial: ${list('skin')}.`;
 if(/parlour|thread|wax|nail|mani|pedi/.test(s))return `Parlour services: ${list('parlour')}.`;
 if(/package|price|cost|rate|charge/.test(s))return 'Packages and prices depend on the service and date, so I won’t guess. Send an enquiry and Maithili will share exact pricing.';
 if(/book|appoint|available|date/.test(s))return 'Use the Booking page: fill the form and WhatsApp opens with your message ready to send. Availability is confirmed by Maithili personally.';
 if(/contact|phone|call|reach/.test(s))return `Phone: ${SITE.phone}\nEmail: ${SITE.email}\nOr message on WhatsApp.`;
 if(/where|location|address/.test(s))return `We’re in ${SITE.address}. Home service is available for selected services.`;
 if(/time|open|hour/.test(s))return `Timings: ${SITE.timings}`;
 if(/cancel|advance/.test(s))return 'Advance and cancellation details are shared when Maithili confirms your booking. See the Booking & Cancellation policy page too.';
 return 'I’m not sure about that one. Maithili can answer it directly — tap WhatsApp below.';}
export default function Chatbot(){const [open,setOpen]=useState(false),[typing,setTyping]=useState(false),[v,setV]=useState('');
 const [msgs,setMsgs]=useState([{r:'b',t:'Hi Gorgeous! Welcome to Maithili Makeup Artist.\n\nI’m Makeup Mitra, your personal beauty assistant.\n\nHow can I help you today?'}]);
 const end=useRef();useEffect(()=>{end.current?.scrollIntoView({behavior:'smooth'})},[msgs,typing,open]);
 const send=t=>{t=t.trim();if(!t)return;setMsgs(m=>[...m,{r:'u',t}]);setV('');setTyping(true);setTimeout(()=>{setMsgs(m=>[...m,{r:'b',t:answer(t)}]);setTyping(false)},650)};
 return <><button className="fab" onClick={()=>setOpen(!open)} aria-label="Open Makeup Mitra chat">{open?'✕':'💬'}</button>
 <AnimatePresence>{open&&<motion.section className="glass chat" initial={{opacity:0,y:30,scale:.95}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:20}} aria-label="Makeup Mitra chat">
  <header>Makeup Mitra <small style={{opacity:.7,fontSize:'.7em'}}>Your Personal Beauty Assistant</small></header>
  <div className="msgs">{msgs.map((m,i)=><div key={i} className={'m '+m.r}>{m.t}</div>)}
   {typing&&<div className="m b dots"><span/><span/><span/></div>}
   {msgs.length===1&&<div className="chips">{Q.map(q=><button key={q} className="chip" onClick={()=>send(q)} style={{cursor:'pointer'}}>{q}</button>)}</div>}
   {msgs.length>1&&<a className="btn btn-wa" style={{alignSelf:'flex-start'}} href={quickWa('your services')} target="_blank" rel="noreferrer">Continue on WhatsApp</a>}<div ref={end}/></div>
  <form className="chatin" onSubmit={e=>{e.preventDefault();send(v)}}><input value={v} onChange={e=>setV(e.target.value)} placeholder="Ask about services…" aria-label="Message"/><button className="btn btn-gold" style={{padding:'0 18px'}}>Send</button></form>
 </motion.section>}</AnimatePresence></>;}
