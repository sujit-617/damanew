'use strict';
const $ = sel => document.querySelector(sel);
const $$ = sel => [...document.querySelectorAll(sel)];
const icon = id => '<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const trips = [
  {
    "name": "Char Dham Yatra",
    "type": "Pilgrimage",
    "image": "char-dham-yatra.webp",
    "alt": "Colourful façade of Badrinath Temple in the Himalayas",
    "text": "Follow the Uttarakhand circuit from Yamunotri and Gangotri to Kedarnath and Badrinath.",
    "badge": "4 Dhams",
    "icon": "pin"
  },
  {
    "name": "Kashmir",
    "type": "Holidays",
    "image": "kashmir.webp",
    "alt": "A colourful shikara on Dal Lake at sunset",
    "text": "Take a shikara across Dal Lake, then explore Gulmarg and the pine forests of Pahalgam.",
    "badge": "5 Nights / 6 Days",
    "icon": "time"
  },
  {
    "name": "Goa",
    "type": "Holidays",
    "image": "goa.webp",
    "alt": "A palm-lined beach and a fishing boat on the Goan coast",
    "text": "Walk through Panaji’s colourful streets and spend a slow afternoon on a South Goa beach.",
    "badge": "3 Nights / 4 Days",
    "icon": "time"
  },
  {
    "name": "12 Jyotirlinga Yatra",
    "type": "Pilgrimage",
    "image": "12-jyotirlinga-yatra.webp",
    "alt": "Somnath Temple overlooking the Arabian Sea",
    "text": "Visit all twelve Jyotirlingas in regional stages, from coastal Somnath to Himalayan Kedarnath.",
    "badge": "12 temples",
    "icon": "pin"
  },
  {
    "name": "Kedarnath",
    "type": "Pilgrimage",
    "image": "kedarnath.webp",
    "alt": "Kedarnath Temple against snow-covered peaks",
    "text": "Trace the Mandakini Valley to Gaurikund and visit Kedarnath Temple beneath snowy peaks.",
    "badge": "Uttarakhand",
    "icon": "pin"
  },
  {
    "name": "South India",
    "type": "Holidays",
    "image": "south-india.webp",
    "alt": "Colourful temple towers in Madurai, Tamil Nadu",
    "text": "Explore Madurai’s temple towers, the shores of Rameswaram and the tip of Kanyakumari.",
    "badge": "6 Nights / 7 Days",
    "icon": "time"
  },
  {
    "name": "Amarnath Yatra",
    "type": "Pilgrimage",
    "image": "amarnath-yatra.webp",
    "alt": "Pilgrims approaching the Amarnath cave in the mountains of Kashmir",
    "text": "Plan a pilgrimage to the holy cave in Kashmir via Pahalgam or Baltal.",
    "badge": "Seasonal yatra",
    "icon": "pin"
  },
  {
    "name": "Northeast India",
    "type": "Holidays",
    "image": "northeast-india.webp",
    "alt": "Waterfalls cascading over lush cliffs in Meghalaya",
    "text": "Travel from Guwahati to Shillong, the waterfalls of Sohra and the riverbanks of Dawki.",
    "badge": "6 Nights / 7 Days",
    "icon": "time"
  },
  {
    "name": "Himachal Pradesh",
    "type": "Holidays",
    "image": "himachal.jpg",
    "alt": "Snow-capped Himalayan peaks and a green mountain meadow",
    "location": "Himachal Pradesh, India",
    "text": "Follow pine-lined roads to Manali and explore the meadows of Solang Valley.",
    "badge": "5 Nights / 6 Days",
    "icon": "time"
  },
  {
    "name": "Kerala",
    "type": "Holidays",
    "image": "kerala.jpg",
    "alt": "A traditional houseboat on the Kerala backwaters",
    "location": "Alleppey, Kerala",
    "text": "Wander Munnar’s tea gardens and cruise the backwaters of Alleppey.",
    "badge": "4 Nights / 5 Days",
    "icon": "time"
  },
  {
    "name": "Rajasthan",
    "type": "Holidays",
    "image": "rajasthan.jpg",
    "alt": "Amber Fort in Jaipur in golden light",
    "location": "Jaipur, Rajasthan",
    "text": "Tour Jaipur’s forts, Jodhpur’s blue lanes and the shores of Lake Pichola.",
    "badge": "6 Nights / 7 Days",
    "icon": "time"
  },
  {
    "name": "Mallikarjun Jyotirlinga",
    "type": "Pilgrimage",
    "image": "mallikarjun-jyotirlinga.webp",
    "alt": "Nandi and a temple tower from the Divine Darshan tour poster",
    "location": "Srisailam, Andhra Pradesh",
    "text": "Visit Srisailam for darshan and spend time beside the Krishna River.",
    "badge": "4 Nights / 5 Days",
    "icon": "time"
  },
  {
    "name": "Agra",
    "type": "Holidays",
    "image": "tajmahal.jpg",
    "alt": "The Taj Mahal and its reflecting pool in Agra",
    "location": "Agra, Uttar Pradesh",
    "text": "Explore Agra Fort and see the Taj Mahal in the soft morning light.",
    "badge": "1 Night / 2 Days",
    "icon": "time"
  }
];
const scenes=['Himachal Pradesh','Kerala','Rajasthan'].map(name=>trips.findIndex(t=>t.name===name));
let current=0;
function showSlide(n){
  current=(n+scenes.length)%scenes.length;
  $$('#scenes img').forEach((img,i)=>img.classList.toggle('visible',i===current));
  $$('#dots button').forEach((btn,i)=>btn.setAttribute('aria-pressed',i===current));
  $('#location span').textContent=trips[scenes[current]].location;
}
scenes.forEach((index,i)=>{
  const trip=trips[index];
  if(i){
    const image=new Image();
    image.src='images/'+trip.image;
    image.alt='';
    $('#scenes').append(image);
  }
  const btn=document.createElement('button');
  btn.setAttribute('aria-label','Show '+trip.location);
  btn.onclick=()=>showSlide(i);
  $('#dots').append(btn);
});
showSlide(0);
$('#previous').onclick=()=>showSlide(current-1);
$('#nextScene').onclick=()=>showSlide(current+1);
let touchStart;
$('.hero').addEventListener('touchstart',e=>{touchStart=e.touches[0]},{passive:true});
$('.hero').addEventListener('touchend',e=>{
  if(!touchStart)return;
  const dx=e.changedTouches[0].clientX-touchStart.clientX;
  if(Math.abs(dx)>65 && Math.abs(e.changedTouches[0].clientY-touchStart.clientY)<50)showSlide(current+(dx<0?1:-1));
  touchStart=null;
});
function tripVisual(t){
  return `<img src="images/${t.image}" alt="${t.alt}" loading="lazy">`;
}
function renderTrips(filter){
  $('#cards').innerHTML=trips.map((t,i)=>{
    if(filter!=='All Trips' && t.type!==filter)return '';
    return `<article class="card">
    <div class="image-box">${tripVisual(t)}<span class="duration">${icon(t.icon)}${t.badge}</span></div>
    <div class="card-info"><h3>${t.name}</h3><p>${t.text}</p>
    <div class="card-bottom"><button class="quote" data-index="${i}" aria-label="Request a quote for ${t.name}">${icon('fly')}Request Quote</button></div></div></article>`;
  }).join('');
}
renderTrips('All Trips');
$$('#filters button').forEach(btn=>btn.onclick=()=>{
  $$('#filters button').forEach(b=>b.setAttribute('aria-pressed',b===btn));
  renderTrips(btn.textContent);
});
$('#cards').onclick=e=>{
  const button=e.target.closest('button.quote');
  if(button)requestQuote(trips[button.dataset.index].name);
};
const form=$('#enquiry');
const {traveller,phone,destination,month}=form.elements;
function requestQuote(name){
  destination.value=name;
  destination.dispatchEvent(new Event('input',{bubbles:true}));
  location.hash='contact';
  $('#contact').scrollIntoView({block:'start'});
  traveller.focus({preventScroll:true});
}
trips.forEach(t=>$('#places').append(new Option(t.name,t.name)));
const now=new Date();
for(let i=0;i<24;i++){
  const date=new Date(now.getFullYear(),now.getMonth()+i,1);
  const label=date.toLocaleString('en-IN',{month:'long',year:'numeric'});
  month.add(new Option(label,label));
}
month.add(new Option('Flexible dates','Flexible dates'));
$('#year').textContent=now.getFullYear();
const waURL=text=>'https://wa.me/'+business.whatsapp+'?text='+encodeURIComponent(text);
$$('.whatsapp').forEach(a=>a.href=waURL('Hello Bhavika, I would like to plan a trip in India with Dama Holidays.'));
let message='';
form.oninput=e=>{
  e.target.setCustomValidity('');
  $('#fallback').hidden=true;
  $('output').textContent='';
};
form.onsubmit=e=>{
  e.preventDefault();
  const digits=phone.value.replace(/\D/g,'');
  if(!traveller.value.trim())traveller.setCustomValidity('Enter your name.');
  if(!destination.value.trim())destination.setCustomValidity('Enter a destination.');
  if(!/^\+?[\d ()-]+$/.test(phone.value.trim())||digits.length<8||digits.length>15||/^0+$/.test(digits))phone.setCustomValidity('Enter a valid phone number with 8 to 15 digits.');
  if(!form.reportValidity())return;
  message=['Hello Bhavika, I would like a holiday quote from Dama Holidays.','Name: '+traveller.value.trim(),'Phone / WhatsApp: '+phone.value.trim(),'Destination: '+destination.value.trim(),'Travel month: '+month.value].join('\n');
  $('#fallback a').href=waURL(message);
  $('#fallback').hidden=false;
  window.open(waURL(message),'_blank','noopener,noreferrer');
};
$('#copy').onclick=async()=>{
  try{await navigator.clipboard.writeText(message);$('output').textContent='Message copied.'}
  catch{$('output').textContent=message}
};
const menu=$('#menu');
function navOpen(open){
  $('#navigation').classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
  menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  menu.innerHTML=open?icon('x'):'<svg viewBox="0 0 24 24"><path d="M2 5h20M2 12h20M2 19h20"/></svg>';
}
menu.onclick=e=>{e.stopPropagation();navOpen(menu.getAttribute('aria-expanded')!=='true')};
document.addEventListener('click',e=>{if(!menu.contains(e.target)&&menu.getAttribute('aria-expanded')==='true')navOpen(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){navOpen(false);menu.focus()}});
const navLinks=$$('nav a');
function activeSection(){
  let active=navLinks[0];
  for(const link of navLinks)if($(link.hash).getBoundingClientRect().top<innerHeight*.32)active=link;
  if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)active=navLinks.at(-1);
  navLinks.forEach(link=>link===active?link.setAttribute('aria-current','page'):link.removeAttribute('aria-current'));
}
window.addEventListener('scroll',activeSection,{passive:true});
activeSection();
function showText(sel,text){
  const el=$(sel);el.hidden=false;el.textContent=text;
}
if(business.experience)showText('#experience',business.experience);
if(business.mapQuery){
  const place=business.mapQuery;
  const map=document.createElement('iframe');
  map.loading='lazy';map.title='Map of '+place;
  map.src='https://www.google.com/maps?q='+encodeURIComponent(place)+'&z=13&output=embed';
  const a=document.createElement('a');
  a.textContent='View '+place+' in Google Maps';
  a.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(place);
  a.target='_blank';a.rel='noopener';
  $('#map').hidden=false;$('#map').append(map,a);
}
if(business.reviews.length){
  $('#reviews').hidden=false;
  if(business.sampleReviews){
    $('#reviews h2').textContent='Sample traveller reviews';
    $('#reviews h2').insertAdjacentHTML('afterend','<p class="disclosure">These examples are fictional and do not represent actual customer feedback.</p>');
  }
  business.reviews.forEach(r=>{
    const quote=document.createElement('blockquote');
    quote.textContent='“'+r.quote+'”';
    const cite=document.createElement('cite');
    cite.textContent=r.name+(r.trip?' · '+r.trip:'');
    quote.append(cite);$('#quotes').append(quote);
  });
}

// Keep the year open until the organiser confirms this departure.
$('#tour-enquiry').href=waURL('Hello Bhavika, I saw the Mallikarjun Jyotirlinga Divine Darshan Tour poster for 13–17 February. Could you confirm the next departure dates, availability and price per person?');
const posterDialog=$('.poster-dialog');
$$('[data-poster]').forEach(trigger=>trigger.onclick=()=>{
  posterDialog.showModal();
  posterDialog.scrollTop=0;
});
$('.poster-bar button').onclick=()=>posterDialog.close();
posterDialog.onclick=event=>{
  if(event.target===posterDialog)posterDialog.close();
};
