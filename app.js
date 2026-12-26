'use strict';
const $ = sel => document.querySelector(sel);
const $$ = sel => [...document.querySelectorAll(sel)];
const icon = id => '<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const trips = [
  {
    "name": "Kashmir",
    "type": "Holidays",
    "image": "kashmir.webp",
    "alt": "A colourful shikara on Dal Lake at sunset",
    "text": "Glide across Dal Lake in a shikara and spend an afternoon beside the Lidder River.",
    "badge": "5 Nights / 6 Days",
    "icon": "time",
    "route": "Srinagar · Gulmarg · Pahalgam",
    "styles": [
      "Mountains",
      "Nature"
    ],
    "region": "Jammu and Kashmir",
    "aliases": "Dal lake",
    "duration": "week"
  },
  {
    "name": "Char Dham Yatra",
    "type": "Pilgrimage",
    "image": "char-dham-yatra.webp",
    "alt": "Colourful façade of Badrinath Temple in the Himalayas",
    "text": "Plan the four shrines around temple opening dates, with extra time for mountain travel and rest.",
    "badge": "4 Dhams",
    "icon": "pin",
    "route": "Yamunotri · Gangotri · Kedarnath · Badrinath",
    "styles": [
      "Pilgrimage",
      "Mountains"
    ],
    "region": "Uttarakhand",
    "aliases": "Chardham haridwar",
    "duration": "flexible"
  },
  {
    "name": "Goa",
    "type": "Holidays",
    "image": "goa.webp",
    "alt": "A palm-lined beach and a fishing boat on the Goan coast",
    "text": "Pair a walk through the colourful streets of Fontainhas with sunset on a quiet stretch of beach.",
    "badge": "3 Nights / 4 Days",
    "icon": "time",
    "route": "Candolim · Panaji · Colva",
    "styles": [
      "Beaches & backwaters",
      "Heritage"
    ],
    "region": "Goa",
    "aliases": "Panjim North South goa",
    "duration": "short"
  },
  {
    "name": "Rajasthan",
    "type": "Holidays",
    "image": "rajasthan.jpg",
    "alt": "Amber Fort in Jaipur in golden light",
    "location": "Jaipur, Rajasthan",
    "text": "Explore Amber Fort, wander the blue lanes of Jodhpur and watch dusk settle over Lake Pichola.",
    "badge": "6 Nights / 7 Days",
    "icon": "time",
    "route": "Jaipur · Jodhpur · Udaipur",
    "styles": [
      "Heritage"
    ],
    "region": "Rajasthan",
    "aliases": "Amber Fort",
    "duration": "week"
  },
  {
    "name": "Kerala",
    "type": "Holidays",
    "image": "kerala.jpg",
    "alt": "A traditional houseboat on the Kerala backwaters",
    "location": "Alleppey, Kerala",
    "text": "Start with tea gardens in the hills and end with a houseboat stay on the backwaters.",
    "badge": "4 Nights / 5 Days",
    "icon": "time",
    "route": "Kochi · Munnar · Alleppey",
    "styles": [
      "Beaches & backwaters",
      "Nature",
      "Mountains"
    ],
    "region": "Kerala",
    "aliases": "Cochin Alappuzha",
    "duration": "week"
  },
  {
    "name": "Kedarnath",
    "type": "Pilgrimage",
    "image": "kedarnath.webp",
    "alt": "Kedarnath Temple against snow-covered peaks",
    "text": "Follow the Mandakini Valley towards the shrine. Plan around registration and seasonal access.",
    "badge": "Uttarakhand",
    "icon": "pin",
    "route": "Guptkashi · Gaurikund · Kedarnath",
    "styles": [
      "Pilgrimage",
      "Mountains"
    ],
    "region": "Uttarakhand",
    "aliases": "Kedarnath Yatra",
    "duration": "flexible"
  },
  {
    "name": "Northeast India",
    "type": "Holidays",
    "image": "northeast-india.webp",
    "alt": "Waterfalls cascading over lush cliffs in Meghalaya",
    "text": "Visit the waterfalls around Sohra and take a day trip to the banks of the Umngot River.",
    "badge": "6 Nights / 7 Days",
    "icon": "time",
    "route": "Guwahati · Shillong · Sohra · Dawki",
    "styles": [
      "Nature",
      "Mountains"
    ],
    "region": "Assam Meghalaya",
    "aliases": "North East India Cherrapunji",
    "duration": "week"
  },
  {
    "name": "12 Jyotirlinga Yatra",
    "type": "Pilgrimage",
    "image": "12-jyotirlinga-yatra.webp",
    "alt": "Somnath Temple overlooking the Arabian Sea",
    "text": "Choose a regional circuit or plan all twelve shrines in stages. Allow for seasonal access at Kedarnath.",
    "badge": "12 temples",
    "icon": "pin",
    "route": "Somnath · Ujjain · Kashi · Rameswaram",
    "styles": [
      "Pilgrimage",
      "Heritage"
    ],
    "region": "Gujarat Madhya Pradesh Uttar Pradesh Tamil Nadu Maharashtra Jharkhand Andhra Pradesh Uttarakhand",
    "aliases": "12 Jyotirling jothirling jyotirlingas varanasi kedarnath trimbakeshwar nageshwar mahakaleshwar omkareshwar grishneshwar bhimashankar mallikarjun baidyanath",
    "duration": "flexible"
  },
  {
    "name": "South India",
    "type": "Holidays",
    "image": "south-india.webp",
    "alt": "Colourful temple towers in Madurai, Tamil Nadu",
    "text": "See the towers of Meenakshi Temple, cross Pamban Bridge and catch sunrise at India’s southern tip.",
    "badge": "6 Nights / 7 Days",
    "icon": "time",
    "route": "Madurai · Rameswaram · Kanyakumari",
    "styles": [
      "Heritage",
      "Pilgrimage"
    ],
    "region": "Tamil Nadu",
    "aliases": "South Indian temples",
    "duration": "week"
  },
  {
    "name": "Amarnath Yatra",
    "type": "Pilgrimage",
    "image": "amarnath-yatra.webp",
    "alt": "Pilgrims approaching the Amarnath cave in the mountains of Kashmir",
    "text": "Coordinate your arrival and return transfers with the route and date on your official yatra permit.",
    "badge": "Seasonal yatra",
    "icon": "pin",
    "route": "Srinagar · Pahalgam or Baltal · Holy Cave",
    "styles": [
      "Pilgrimage",
      "Mountains"
    ],
    "region": "Jammu and Kashmir",
    "aliases": "Amarnath ji",
    "duration": "flexible"
  },
  {
    "name": "Himachal Pradesh",
    "type": "Holidays",
    "image": "himachal.jpg",
    "alt": "Snow-capped Himalayan peaks and a green mountain meadow",
    "location": "Himachal Pradesh, India",
    "text": "Walk along the Ridge, stop by the Beas River and explore the meadows beyond Manali.",
    "badge": "5 Nights / 6 Days",
    "icon": "time",
    "route": "Shimla · Manali · Solang Valley",
    "styles": [
      "Mountains",
      "Nature"
    ],
    "region": "Himachal Pradesh",
    "aliases": "Kufri",
    "duration": "week"
  },
  {
    "name": "Mallikarjun Jyotirlinga",
    "type": "Pilgrimage",
    "image": "mallikarjun-jyotirlinga.webp",
    "alt": "Nandi and a temple tower from the Divine Darshan tour poster",
    "location": "Srisailam, Andhra Pradesh",
    "text": "Plan your darshan and a visit to Pathala Ganga. Ask Bhavika to confirm the next group departure.",
    "badge": "4 Nights / 5 Days",
    "icon": "time",
    "route": "Srisailam Temple · Krishna River",
    "styles": [
      "Pilgrimage"
    ],
    "region": "Andhra Pradesh",
    "aliases": "Mallikarjuna Jyotirling",
    "duration": "week"
  },
  {
    "name": "Agra",
    "type": "Holidays",
    "image": "tajmahal.jpg",
    "alt": "The Taj Mahal and its reflecting pool in Agra",
    "location": "Agra, Uttar Pradesh",
    "text": "See the Taj Mahal in the soft morning light and explore the sandstone courtyards of Agra Fort.",
    "badge": "1 Night / 2 Days",
    "icon": "time",
    "route": "Taj Mahal · Agra Fort · Mehtab Bagh",
    "styles": [
      "Heritage"
    ],
    "region": "Uttar Pradesh",
    "aliases": "Tajmahal weekend",
    "duration": "short"
  }
];
const scenes=[
  ['kashmir-valley.webp','Pahalgam, Kashmir'],
  ['kerala.jpg','Alleppey, Kerala'],
  ['rajasthan.jpg','Jaipur, Rajasthan'],
  ['himachal.jpg','Himachal Pradesh, India']
];
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
let current=0, timer, playing=!reducedMotion.matches, heroVisible=true;
const hero=$('.hero');
function scheduleSlide(){
  clearTimeout(timer);
  if(playing && !document.hidden && heroVisible){
    timer=setTimeout(()=>showSlide(current+1),9000);
  }
}
function setPlayback(enabled){
  playing=enabled;
  $('#autoplay').innerHTML=icon(playing?'pause':'play');
  $('#autoplay').setAttribute('aria-label',playing?'Pause slideshow':'Play slideshow');
  hero.classList.toggle('paused',!playing);
  scheduleSlide();
}
function showSlide(n,manual=false){
  if(manual)setPlayback(false);
  current=(n+scenes.length)%scenes.length;
  $$('#scenes img').forEach((img,i)=>img.classList.toggle('visible',i===current));
  $$('#dots button').forEach((btn,i)=>btn.setAttribute('aria-pressed',i===current));
  $('#location span').textContent=scenes[current][1];
  scheduleSlide();
}
scenes.forEach(([imageName,place],i)=>{
  if(i){
    const image=new Image();
    image.src='images/'+imageName;
    image.alt='';
    $('#scenes').append(image);
  }
  const btn=document.createElement('button');
  btn.setAttribute('aria-label','Show '+place);
  btn.onclick=()=>showSlide(i,true);
  $('#dots').append(btn);
});
$('#location').setAttribute('aria-live','off');
setPlayback(playing);
showSlide(0);
$('#previous').onclick=()=>showSlide(current-1,true);
$('#nextScene').onclick=()=>showSlide(current+1,true);
$('#autoplay').onclick=()=>setPlayback(!playing);
hero.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')&&e.target.id!=='autoplay')setPlayback(false)});
document.addEventListener('visibilitychange',scheduleSlide);
reducedMotion.addEventListener('change',e=>{if(e.matches)setPlayback(false)});
if('IntersectionObserver' in window){
  new IntersectionObserver(([entry])=>{heroVisible=entry.isIntersecting;scheduleSlide()}).observe(hero);
}
let touchStart;
hero.addEventListener('touchstart',e=>{touchStart=e.touches[0]},{passive:true});
hero.addEventListener('touchend',e=>{
  if(!touchStart)return;
  const dx=e.changedTouches[0].clientX-touchStart.clientX;
  if(Math.abs(dx)>65 && Math.abs(e.changedTouches[0].clientY-touchStart.clientY)<50)showSlide(current+(dx<0?1:-1),true);
  touchStart=null;
});

const finder=$('#finder');
const query=$('#query'),interest=$('#style'),duration=$('#length');
let selectedType='All Trips', expanded=false, criteria={};
const normalise=str=>str.toLowerCase().replace(/[^a-z0-9\u0900-\u097f]+/g,' ').trim();
const pageSize=6;
trips.map(t=>t.name).sort().forEach(n=>$('#ideas').append(new Option(n,n)));
function tripMatches(t){
  const {term,kind,length}=criteria;
  if(selectedType!=='All Trips' && selectedType!==t.type)return false;
  if(kind && !t.styles.includes(kind))return false;
  if(length && t.duration!==length)return false;
  if(!term)return true;
  const corpus=normalise([t.name,t.route,t.text,t.region,t.aliases||'',...t.styles].join(' '));
  return normalise(term).split(' ').every(word=>corpus.includes(word));
}
function renderTrips(){
  const items=trips.map((t,i)=>({t,i})).filter(({t})=>tripMatches(t));
  const filters=[criteria.term,criteria.kind,criteria.label].filter(Boolean);
  const count=items.length;
  $('#results').hidden=filters.length===0;
  $('#result-text').textContent=count+(count===1?' trip':' trips')+' · '+filters.join(' · ');
  $('#no-matches').hidden=count>0;
  $('#cards').hidden=count===0;
  $('#cards').innerHTML=items.slice(0,expanded?count:pageSize).map(({t,i})=>
    `<article class="card">
      <div class="image-box">
        <img src="images/${t.image}" alt="${t.alt}" loading="lazy">
        <span class="duration">${icon(t.icon)}${t.badge}</span>
        <h3>${t.name}</h3>
      </div>
      <div class="card-info">
        <div class="stops">${icon('pin')}<span>${t.route}</span></div>
        <p>${t.text}</p>
        <div class="card-bottom"><span>${t.styles[0]}</span><button class="quote" data-index="${i}" aria-label="Request a quote for ${t.name}">Request Quote</button></div>
      </div>
    </article>`
  ).join('');
  const more=$('#show-trips');
  more.parentElement.hidden=count<=pageSize;
  more.setAttribute('aria-expanded',expanded);
  more.innerHTML=(expanded?'Show fewer trips':'Show all '+count+' trips')+icon('next');
  $$('#filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===selectedType));
}
function jumpToResults(){
  if(location.hash!=='#trips')history.pushState(null,'','#trips');
  $('#trips').scrollIntoView({block:'start'});
}
function resetSearch(){
  finder.reset();
  criteria={};
  selectedType='All Trips';
  expanded=false;
  renderTrips();
}
finder.onsubmit=e=>{
  e.preventDefault();
  criteria={term:query.value.trim(),kind:interest.value,length:duration.value,
    label:duration.value?duration.selectedOptions[0].textContent:''};
  expanded=true;
  selectedType='All Trips';
  renderTrips();
  jumpToResults();
  $('#trips h2').focus({preventScroll:true});
};
$('#trips h2').tabIndex=-1;
$('#clear-search').onclick=()=>{resetSearch();jumpToResults();$('#filters button').focus({preventScroll:true})};
$('#show-trips').onclick=()=>{
  expanded=!expanded;
  renderTrips();
  if(!expanded)jumpToResults();
  else{
    const firstNew=$$('#cards .card')[pageSize];
    firstNew.scrollIntoView({block:'start'});
    firstNew.querySelector('button').focus({preventScroll:true});
  }
};
$$('#filters button').forEach(btn=>btn.onclick=()=>{
  selectedType=btn.textContent;
  expanded=selectedType!=='All Trips'||!!(criteria.term||criteria.kind||criteria.length);
  renderTrips();
});
$$('a[href="#trips"]').forEach(a=>a.addEventListener('click',()=>{resetSearch();expanded=true;renderTrips()}));
$('#cards').onclick=e=>{
  const button=e.target.closest('button.quote');
  if(button)requestQuote(trips[button.dataset.index].name);
};
$('#custom-quote').onclick=()=>requestQuote(criteria.term||criteria.kind||'');
renderTrips();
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
