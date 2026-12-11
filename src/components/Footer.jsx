import {Link} from 'react-router-dom';import {SITE} from '../data/site';import {quickWa} from '../utils/whatsapp';
export default function Footer(){return <footer className="foot"><div className="wrap"><div className="grid">
 <div><h3>Maithili Makeup Artist</h3><p>Your Beauty, Your Style, Your Special Moments.</p></div>
 <div><h3>Explore</h3><p><Link to="/services">Services</Link><br/><Link to="/gallery">Gallery</Link><br/><Link to="/booking">Book</Link><br/><Link to="/faqs">FAQs</Link></p></div>
 <div><h3>Connect</h3><p><a href={SITE.instagram} target="_blank" rel="noreferrer">Instagram</a><br/><a href={quickWa('your services')} target="_blank" rel="noreferrer">WhatsApp</a><br/><a href={SITE.googleReview} target="_blank" rel="noreferrer">Review us on Google</a></p></div>
 <div><h3>Policies</h3><p><Link to="/privacy">Privacy</Link><br/><Link to="/terms">Terms</Link><br/><Link to="/cancellation">Booking &amp; Cancellation</Link></p></div></div>
 <p style={{opacity:.7,fontSize:'.85rem'}}>© {new Date().getFullYear()} Maithili Makeup Artist. All rights reserved.</p></div></footer>;}
