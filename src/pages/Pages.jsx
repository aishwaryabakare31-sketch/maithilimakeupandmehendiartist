import {useState} from 'react';import {Link,useParams} from 'react-router-dom';import {motion} from 'framer-motion';
import {SITE,CATEGORIES,FAQS} from '../data/site';import {buildMessage,waLink,quickWa} from '../utils/whatsapp';
const rv={initial:{opacity:0,y:30},whileInView:{opacity:1,y:0},viewport:{once:true,margin:'-60px'},transition:{duration:.6}};
const Head=({e,t,s})=><div className="center"><p className="eyebrow">{e}</p><h2>{t}</h2>{s&&<p className="lead">{s}</p>}</div>;
const Petals=()=>[0,1,2,3,4,5].map(i=><motion.span key={i} className="petal" style={{left:`${8+i*16}%`,top:`${10+(i*23)%70}%`,width:14+i%3*8,height:14+i%3*8}} animate={{y:[0,-26,0],rotate:[0,40,0]}} transition={{duration:6+i,repeat:Infinity,ease:'easeInOut'}}/>);
const Empty=({what})=><div className="glass card center"><p>{what}</p></div>;

export function Home(){return <>
 <header className="hero"><Petals/><div className="wrap"><div>
  <motion.p className="script" style={{fontSize:'2rem'}} initial={{opacity:0}} animate={{opacity:1}}>Maithili Makeup Artist</motion.p>
  <motion.h1 initial={{opacity:0,y:30}} animate={{opacity:1,y:0}} transition={{delay:.2,duration:.8}}>Your Beauty, Your Style, Your Special Moments.</motion.h1>
  <p>From timeless bridal elegance to everyday beauty care, let us make every moment beautiful.</p>
  <div className="ctas"><Link to="/booking" className="btn btn-gold">Book an Appointment</Link><Link to="/services" className="btn btn-line">Explore Our Services</Link><Link to="/gallery" className="btn btn-line">View Our Gallery</Link><a className="btn btn-wa" href={quickWa('your services')} target="_blank" rel="noreferrer">WhatsApp Enquiry</a></div></div>
  <motion.div className="logoRing" initial={{scale:.85,opacity:0}} animate={{scale:1,opacity:1}} transition={{duration:1}}><img src="/logo.jpg" alt="Maithili Makeup Artist logo"/></motion.div></div></header>
 <section className="sec"><div className="wrap"><Head e="About" t="Artistry with a Royal Touch" s="Maithili Makeup Artist brings bridal, party and everyday beauty together with a personal, detail-focused approach."/>
  <p className="center"><Link to="/about" className="btn btn-line">Know More</Link></p></div></section>
 <section className="sec" style={{background:'var(--champagne)'}}><div className="wrap"><Head e="What we do" t="Our Services"/><div className="grid">
  {CATEGORIES.map(c=><motion.div key={c.id} {...rv} className="glass card"><div className="ic">{c.icon}</div><h3>{c.title}</h3><p>{c.blurb}</p><p><Link to={`/services/${c.id}`} className="btn btn-line" style={{marginTop:12}}>View services</Link></p></motion.div>)}</div></div></section>
 <section className="sec"><div className="wrap"><Head e="Showcase" t="Bridal Makeup & Mehendi" s="Real photos from Maithili’s portfolio appear on the Gallery page as they are added."/>
  <div className="grid"><Link to="/makeup" className="glass card center"><div className="ic">💄</div><h3>Bridal Makeup</h3></Link><Link to="/mehendi" className="glass card center"><div className="ic">🌿</div><h3>Bridal Mehendi</h3></Link></div></div></section>
 <section className="sec" style={{background:'var(--champagne)'}}><div className="wrap"><Head e="Why us" t="Why Choose Maithili?"/><div className="grid">
  {[['Personal attention','Every look is tailored to you.'],['Home & parlour','Choose what suits your event.'],['Full range','Makeup, mehendi, hair, skin and parlour in one place.']].map(([a,b])=><motion.div key={a} {...rv} className="glass card"><h3>{a}</h3><p>{b}</p></motion.div>)}</div></div></section>
 <section className="sec"><div className="wrap"><Head e="Simple" t="How Booking Works"/><div className="grid">
  {['Choose your service','Fill the form','WhatsApp opens with your message','Maithili confirms date & price'].map((s,i)=><motion.div key={s} {...rv} className="glass card center"><div className="script" style={{fontSize:'2.6rem'}}>{i+1}</div><p>{s}</p></motion.div>)}</div></div></section>
 <section className="sec" style={{background:'var(--champagne)'}}><div className="wrap"><Head e="Kind words" t="Customer Testimonials"/><Empty what="Approved customer reviews will appear here. (Review submission arrives with the backend in the next stage.)"/>
  <p className="center" style={{marginTop:20}}><a className="btn btn-line" href={SITE.googleReview} target="_blank" rel="noreferrer">Review us on Google</a></p></div></section>
 <section className="sec"><div className="wrap center"><Head e="Follow" t="On Instagram"/><a className="btn btn-gold" href={SITE.instagram} target="_blank" rel="noreferrer">Follow Us</a></div></section></>;}

export function About(){return <section className="sec pt"><div className="wrap"><Head e="About" t="Maithili Makeup Artist" s="Edit this text from the admin panel in the next stage."/>
 <div className="glass card"><p>Maithili is a professional makeup artist and beauty expert specialising in bridal looks, mehendi artistry, hairstyling and skincare. Her philosophy: enhance your natural beauty so you feel confident and radiant on every special day.</p>
 <p style={{marginTop:14}}>Specialisations: Bridal &amp; HD makeup · Airbrush · Mehendi · Hairstyling · Facials · Parlour services.</p><p style={{marginTop:14}}><Link to="/booking" className="btn btn-gold">Book an Appointment</Link></p></div></div></section>;}

export function Services({only}){const {cat}=useParams();const id=only||cat;const cats=id?CATEGORIES.filter(c=>c.id===id):CATEGORIES;
 return <section className="sec pt"><div className="wrap"><Head e="Services" t={id&&cats[0]?cats[0].title+' Services':'Our Services'} s="Starting prices are shared on WhatsApp — pricing is never guessed."/>
 {!cats.length&&<Empty what="Category not found."/>}
 {cats.map(c=><div key={c.id} style={{marginBottom:48}}><h3 style={{fontSize:'2rem',marginBottom:14}}>{c.icon} {c.title}</h3><div className="grid">
  {c.items.map(it=><motion.div key={it} {...rv} className="glass card"><h3>{it}</h3><p style={{margin:'6px 0 14px',fontSize:'.9rem'}}>Price on request</p>
   <Link className="btn btn-gold" to={`/booking?service=${encodeURIComponent(it)}&cat=${c.id}`}>Book</Link> <a className="btn btn-line" href={quickWa(it)} target="_blank" rel="noreferrer">WhatsApp</a></motion.div>)}</div></div>)}</div></section>;}

const PHOTOS=Object.entries(import.meta.glob('../assets/gallery/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',{eager:true,query:'?url',import:'default'})).sort(([a],[b])=>a.localeCompare(b)).map(([p,url])=>{const parts=p.split('/assets/gallery/')[1].split('/');return {url,cat:parts.length>1?parts[0]:'Gallery'};});
export function Gallery(){const [cat,setCat]=useState('');const [open,setOpen]=useState(null);
 const cats=[...new Set(PHOTOS.map(p=>p.cat))];const list=PHOTOS.filter(p=>!cat||p.cat===cat);
 return <section className="sec pt"><div className="wrap"><Head e="Portfolio" t="Gallery" s="A look at real work by Maithili."/>
 {PHOTOS.length===0?<Empty what="Photos will be added soon."/>:<>
 <div className="chips gchips"><button className="chip" aria-pressed={!cat} onClick={()=>setCat('')}>All</button>{cats.map(c=><button key={c} className="chip" aria-pressed={cat===c} onClick={()=>setCat(c)}>{c}</button>)}</div>
 <div className="gGrid">{list.map((p,i)=><figure key={p.url} onClick={()=>setOpen(i)}><img src={p.url} alt={p.cat} loading="lazy"/></figure>)}</div></>}
 {open!==null&&list[open]&&<div className="lbx" onClick={()=>setOpen(null)}><img src={list[open].url} alt={list[open].cat}/></div>}
 </div></section>;}

const need=['name','mobile','category','date','time','location','type'];
export function Booking(){const q=new URLSearchParams(location.search);const [f,setF]=useState({name:'',mobile:'',whatsapp:'',email:'',category:q.get('cat')||'',service:q.get('service')||'',date:'',time:'',location:'',type:'Parlour Visit',people:'',event:'',notes:''});
 const [e,setE]=useState({}),[msg,setMsg]=useState(''),[copied,setCopied]=useState(false);
 const set=k=>ev=>setF({...f,[k]:ev.target.value});const cat=CATEGORIES.find(c=>c.id===f.category);
 const validate=()=>{const x={};need.forEach(k=>{if(!String(f[k]).trim())x[k]='Required'});
  if(f.mobile&&!/^[+\d][\d\s-]{8,14}$/.test(f.mobile))x.mobile='Enter a valid number';
  if(f.email&&!/^\S+@\S+\.\S+$/.test(f.email))x.email='Invalid email';
  if(f.date&&new Date(f.date)<new Date(new Date().toDateString()))x.date='Choose a future date';setE(x);return !Object.keys(x).length};
 const submit=ev=>{ev.preventDefault();if(!validate())return;const m=buildMessage({...f,category:cat?.title||f.category});setMsg(m);window.open(waLink(m),'_blank','noopener')};
 const F=({k,l,t='text',full,children})=><div className={full?'full':''}><label htmlFor={k}>{l}</label>{children||<input id={k} type={t} value={f[k]} onChange={set(k)}/>}{e[k]&&<div className="err">{e[k]}</div>}</div>;
 return <section className="sec pt"><div className="wrap" style={{maxWidth:860}}><Head e="Booking" t="Book an Appointment" s="Submitting opens WhatsApp with your message pre-filled. You still need to press Send there — opening WhatsApp does not mean the message was sent."/>
 <form className="glass card form" onSubmit={submit} noValidate>
  <F k="name" l="Your name *"/><F k="mobile" l="Mobile number *" t="tel"/><F k="whatsapp" l="WhatsApp number" t="tel"/><F k="email" l="Email (optional)" t="email"/>
  <F k="category" l="Service category *"><select id="category" value={f.category} onChange={e2=>setF({...f,category:e2.target.value,service:''})}><option value="">Select…</option>{CATEGORIES.map(c=><option key={c.id} value={c.id}>{c.title}</option>)}</select></F>
  <F k="service" l="Specific service"><select id="service" value={f.service} onChange={set('service')}><option value="">Any / not sure</option>{cat?.items.map(i=><option key={i}>{i}</option>)}</select></F>
  <F k="date" l="Appointment date *" t="date"/><F k="time" l="Preferred time *" t="time"/><F k="location" l="Appointment location *"/>
  <F k="type" l="Service type *"><select id="type" value={f.type} onChange={set('type')}><option>Parlour Visit</option><option>Home Service</option></select></F>
  <F k="people" l="Number of people" t="number"/><F k="event" l="Event type"/>
  <F k="notes" l="Additional requirements" full><textarea id="notes" rows={3} value={f.notes} onChange={set('notes')}/></F>
  <div className="full ctas"><button className="btn btn-wa">Send Enquiry on WhatsApp</button></div></form>
 {msg&&<div className="glass card" style={{marginTop:24}}><h3>Prefer Instagram?</h3><p>Instagram can’t pre-fill messages. Copy your enquiry, open our profile and paste it into a DM.</p><pre style={{whiteSpace:'pre-wrap',margin:'12px 0',fontFamily:'inherit',fontSize:'.9rem'}}>{msg}</pre>
  <button className="btn btn-line" onClick={()=>navigator.clipboard.writeText(msg).then(()=>setCopied(true))}>{copied?'Copied ✓':'Copy Message'}</button> <a className="btn btn-gold" href={SITE.instagram} target="_blank" rel="noreferrer">Open Instagram</a></div>}</div></section>;}

export function FAQPage(){const [o,setO]=useState(0);return <section className="sec pt"><div className="wrap" style={{maxWidth:820}}><Head e="Help" t="Frequently Asked Questions"/>
 {FAQS.map(([q,a],i)=><div className="faq" key={q}><button onClick={()=>setO(o===i?-1:i)} aria-expanded={o===i}>{q}<span>{o===i?'−':'+'}</span></button>
  <motion.div initial={false} animate={{height:o===i?'auto':0,opacity:o===i?1:0}} style={{overflow:'hidden'}}><p style={{paddingBottom:20}}>{a}</p></motion.div></div>)}</div></section>;}

export function Contact(){const [f,setF]=useState({name:'',msg:''}),[er,setEr]=useState('');
 const go=e=>{e.preventDefault();if(!f.name.trim()||!f.msg.trim())return setEr('Please fill in both fields.');setEr('');window.open(waLink(`Hello Maithili Makeup Artist! I'm ${f.name}.\n${f.msg}\n${SITE.url}`),'_blank','noopener')};
 return <section className="sec pt"><div className="wrap"><Head e="Contact" t="Get in Touch"/><div className="grid">
 <div className="glass card"><p><b>Phone:</b> {SITE.phone}</p><p><b>Email:</b> {SITE.email}</p><p><b>Address:</b> {SITE.address}</p><p><b>Timings:</b> {SITE.timings}</p>
  <p style={{marginTop:14}}><a className="btn btn-wa" href={quickWa('your services')} target="_blank" rel="noreferrer">WhatsApp</a> <a className="btn btn-line" href={SITE.instagram} target="_blank" rel="noreferrer">Instagram</a></p></div>
 <form className="glass card" onSubmit={go} noValidate><label htmlFor="cn">Name</label><input id="cn" value={f.name} onChange={e=>setF({...f,name:e.target.value})}/><label htmlFor="cm" style={{marginTop:12}}>Message</label><textarea id="cm" rows={4} value={f.msg} onChange={e=>setF({...f,msg:e.target.value})}/>{er&&<div className="err">{er}</div>}<button className="btn btn-gold" style={{marginTop:14}}>Send via WhatsApp</button></form></div>
 <iframe title="Location map" src={SITE.mapsEmbed} loading="lazy" style={{width:'100%',height:320,border:0,borderRadius:22,marginTop:24}}/></div></section>;}

export function Policy({t}){return <section className="sec pt"><div className="wrap" style={{maxWidth:760}}><h2>{t}</h2><p>Template text — Maithili should review and replace this with her actual policy before launch (booking advance, cancellation window, data handling).</p></div></section>;}
export function NotFound(){return <section className="sec pt center"><div className="wrap"><h2>Page not found</h2><p className="lead">The page you’re looking for doesn’t exist.</p><Link className="btn btn-gold" to="/">Back to Home</Link></div></section>;}
