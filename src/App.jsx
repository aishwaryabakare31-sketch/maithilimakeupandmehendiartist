import {useEffect} from 'react';import {Routes,Route,useLocation} from 'react-router-dom';import {AnimatePresence,motion} from 'framer-motion';
import Intro from './components/Intro';import Navbar from './components/Navbar';import Footer from './components/Footer';import Chatbot from './components/Chatbot';
import {Home,About,Services,Gallery,Booking,FAQPage,Contact,Policy,NotFound} from './pages/Pages';
const P=({children})=><motion.div initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} exit={{opacity:0}} transition={{duration:.4}}>{children}</motion.div>;
export default function App(){const loc=useLocation();
 useEffect(()=>{window.scrollTo(0,0)},[loc.pathname]);
 return <><Intro/><Navbar/><AnimatePresence mode="wait"><Routes location={loc} key={loc.pathname}>
  <Route path="/" element={<P><Home/></P>}/><Route path="/about" element={<P><About/></P>}/>
  <Route path="/services" element={<P><Services/></P>}/><Route path="/services/:cat" element={<P><Services/></P>}/>
  <Route path="/mehendi" element={<P><Services only="mehendi"/></P>}/><Route path="/makeup" element={<P><Services only="makeup"/></P>}/>
  <Route path="/gallery" element={<P><Gallery/></P>}/><Route path="/booking" element={<P><Booking/></P>}/>
  <Route path="/faqs" element={<P><FAQPage/></P>}/><Route path="/contact" element={<P><Contact/></P>}/>
  <Route path="/privacy" element={<P><Policy t="Privacy Policy"/></P>}/><Route path="/terms" element={<P><Policy t="Terms & Conditions"/></P>}/><Route path="/cancellation" element={<P><Policy t="Booking & Cancellation Policy"/></P>}/>
  <Route path="*" element={<P><NotFound/></P>}/></Routes></AnimatePresence><Footer/><Chatbot/></>;}
