import {SITE} from '../data/site';
export function buildMessage(f){
 const rows=['Hello Maithili Makeup Artist!','','I would like to enquire about booking your services.','',
 `Name: ${f.name}`,`Mobile: ${f.mobile}`,f.whatsapp?`WhatsApp: ${f.whatsapp}`:null,f.email?`Email: ${f.email}`:null,
 `Service: ${f.service||f.category}`,f.event?`Event: ${f.event}`:null,`Appointment Date: ${f.date}`,`Preferred Time: ${f.time}`,
 `Location: ${f.location}`,`Service Type: ${f.type}`,f.people?`People: ${f.people}`:null,f.notes?`Requirements: ${f.notes}`:null,'',
 'Please share your availability and pricing.','',`Website: ${SITE.url}`,'Thank you!'];
 return rows.filter(r=>r!==null).join('\n');
}
export const waLink=(t)=>`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t)}`;
export const quickWa=(s)=>waLink(`Hello Maithili Makeup Artist! I would like to enquire about ${s}. Please share availability and pricing.\n${SITE.url}`);
