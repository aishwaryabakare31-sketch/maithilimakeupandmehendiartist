import {useEffect,useState} from 'react';import {NavLink,Link} from 'react-router-dom';import {SITE} from '../data/site';import {quickWa} from '../utils/whatsapp';
const L=[['/','Home'],['/about','About Us'],['/services','Services'],['/mehendi','Mehendi'],['/makeup','Makeup'],['/gallery','Gallery'],['/booking','Booking'],['/faqs','FAQs'],['/contact','Contact Us']];
export default function Navbar(){const [sc,setSc]=useState(false),[open,setOpen]=useState(false);
 useEffect(()=>{const f=()=>setSc(scrollY>30);f();addEventListener('scroll',f,{passive:true});return()=>removeEventListener('scroll',f)},[]);
 return <nav className={'nav'+(sc?' sc':'')} aria-label="Main"><div className="wrap in">
<Link to="/" className="brand"><img src="/logo.jpg" alt="Maithili Makeup Artist logo"/><span>Maithili Makeup Artist</span></Link>  <div className={'links'+(open?' open':'')} onClick={()=>setOpen(false)}>
   {L.map(([to,t])=><NavLink key={to} to={to} end={to==='/'} className={({isActive})=>isActive?'on':''}>{t}</NavLink>)}
   <a href={SITE.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">Instagram</a>
   <a href={quickWa('your services')} target="_blank" rel="noreferrer" aria-label="WhatsApp">WhatsApp</a>
   <Link to="/booking" className="btn btn-gold">Book Appointment</Link></div>
  <button className="burger" onClick={()=>setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open?'✕':'☰'}</button></div></nav>;}
