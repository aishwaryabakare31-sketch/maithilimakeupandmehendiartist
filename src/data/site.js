// CENTRAL BUSINESS CONFIG – replace placeholders. (Stage 2 moves this into the admin panel.)
export const SITE={
 name:'Maithili Makeup Artist',
 whatsapp:'919552321355', // country code + number, no + or spaces  <-- REPLACE
 phone:'+91 9552321355', email:'hello@example.com',
 instagram:'https://www.instagram.com/maithili_makeupartist/', googleReview:'https://www.google.com/', // <-- REPLACE
 address:'Pune, Maharashtra, India', mapsEmbed:'https://www.google.com/maps?q=Pune&output=embed',
 timings:'Mon–Sun: 10:00 AM – 8:00 PM (by appointment)', url:typeof location!=='undefined'?location.origin:''
};
export const CATEGORIES=[
 {id:'makeup',title:'Makeup',icon:'💄',blurb:'Bridal, HD, airbrush and every occasion.',items:['Bridal Makeup','HD Bridal Makeup','Airbrush Makeup','Engagement Makeup','Reception Makeup','Party Makeup','Haldi Makeup','Wedding Guest Makeup','Traditional Makeup','Natural Makeup','Glam Makeup','Photoshoot Makeup','Customized Makeup']},
 {id:'mehendi',title:'Mehendi',icon:'🌿',blurb:'Intricate designs from minimal to full bridal.',items:['Bridal Mehendi','Engagement Mehendi','Arabic Mehendi','Traditional Mehendi','Rajasthani Mehendi','Indo-Arabic Mehendi','Minimal Mehendi','Front-Hand Mehendi','Back-Hand Mehendi','Full-Hand Mehendi','Feet Mehendi','Festival Mehendi','Customized Mehendi','Baby Shower Mehendi','Wedding Guest Mehendi']},
 {id:'hair',title:'Hair',icon:'✨',blurb:'Cuts, styling and treatments.',items:['Haircut','Hair Styling','Bridal Hairstyling','Curls','Straightening','Hair Treatment','Hair Spa','Customized Hairstyles']},
 {id:'skin',title:'Skin & Facial',icon:'🌸',blurb:'Glow for the everyday and the big day.',items:['Basic Facial','Cleanup','Bridal Facial','Glow Facial','Skin Care','Face Pack','De-Tan Treatment','Customized Facial']},
 {id:'parlour',title:'Parlour',icon:'👑',blurb:'Threading, waxing, nails and more.',items:['Eyebrow Threading','Upper Lip Threading','Full Face Threading','Waxing','Manicure','Pedicure','Bleach','Other Beauty Services']}
];
export const FAQS=[
 ['How do I book?','Fill the booking form or tap WhatsApp. Your enquiry opens in WhatsApp pre-filled — press send to share it with Maithili.'],
 ['How early should bridal makeup be booked?','As early as your wedding date is fixed — ideally 2–3 months ahead for peak season.'],
 ['Do you provide home services?','Yes, home service is available for selected services. Choose "Home Service" in the booking form.'],
 ['Do you accept customized mehendi designs?','Yes. Share a reference and we will tailor the design.'],
 ['What is the booking advance and cancellation policy?','These are confirmed on WhatsApp when Maithili replies. Please ask for current details.'],
 ['Do you take group bookings?','Yes — mention the number of people in the form.'],
 ['How can I check pricing and available dates?','Send an enquiry; availability and pricing are confirmed personally on WhatsApp.']];
