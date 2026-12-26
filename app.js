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
    "text": "Watch shikaras glide past the houseboats on Dal Lake, then trade the city for pine forests in Gulmarg and riverside walks in Pahalgam.",
    "badge": "5 Nights / 6 Days",
    "icon": "time",
    "route": "Srinagar · Gulmarg · Pahalgam",
    "extra": "Spend a quiet morning at a Mughal garden in Srinagar. In Pahalgam, pack a picnic for a slow afternoon by the Lidder River.",
    "tip": "If a gondola ride is a priority, tell us before choosing your Gulmarg date so we can check ticket options.",
    "style": "Mountains"
  },
  {
    "name": "Char Dham Yatra",
    "type": "Pilgrimage",
    "image": "char-dham-yatra.webp",
    "alt": "Colourful façade of Badrinath Temple in the Himalayas",
    "text": "Visit the four Himalayan shrines of Uttarakhand, from the river valleys of Yamunotri and Gangotri to the mountain temples of Kedarnath and Badrinath.",
    "badge": "4 Dhams",
    "icon": "pin",
    "route": "Yamunotri · Gangotri · Kedarnath · Badrinath",
    "extra": "Include a stop at Devprayag to see the Alaknanda and Bhagirathi meet. Allow a separate evening for the Ganga aarti in Haridwar.",
    "tip": "Share your group’s preferred walking distance and rest days. We can adjust overnight stops around temple dates and registration.",
    "style": "Pilgrimage"
  },
  {
    "name": "Goa",
    "type": "Holidays",
    "image": "goa.webp",
    "alt": "A palm-lined beach and a fishing boat on the Goan coast",
    "text": "Wander through the colourful lanes of Fontainhas in Panaji, try a Goan thali and finish the day with a long walk along the sand at Candolim.",
    "badge": "3 Nights / 4 Days",
    "icon": "time",
    "route": "Candolim · Panaji · Colva",
    "extra": "For a slower beach day, head south to Colva. If you prefer architecture, pair a Panaji walk with the churches of Old Goa.",
    "tip": "For a short break, choose one beach as your base. Let us know if cafés and markets or a quieter stretch of coast matter more.",
    "style": "Beaches & backwaters"
  },
  {
    "name": "Rajasthan",
    "type": "Holidays",
    "image": "rajasthan.jpg",
    "alt": "Amber Fort in Jaipur in golden light",
    "text": "Explore Amber Fort in Jaipur, look out over Jodhpur’s blue houses from Mehrangarh Fort and watch the lights come on around Lake Pichola in Udaipur.",
    "badge": "6 Nights / 7 Days",
    "icon": "time",
    "route": "Jaipur · Jodhpur · Udaipur",
    "extra": "Ask about a block-printing workshop near Jaipur or set aside an evening to browse the textiles and spices around Jodhpur’s clock tower.",
    "tip": "Leave the mornings for forts and the afternoons for shaded courtyards. Tell us if you prefer a heritage stay or a central hotel.",
    "style": "Heritage"
  },
  {
    "name": "Kerala",
    "type": "Holidays",
    "image": "kerala.jpg",
    "alt": "A traditional houseboat on the Kerala backwaters",
    "text": "Walk the waterfront in Fort Kochi, wind through the tea estates of Munnar and watch village life pass by from a houseboat on the Alleppey backwaters.",
    "badge": "4 Nights / 5 Days",
    "icon": "time",
    "route": "Kochi · Munnar · Alleppey",
    "extra": "Try a tea tasting in the hills or take a small boat along a narrow canal to see the paddy fields and waterside homes up close.",
    "tip": "Choose between a day cruise and a night on board. Share your room and meal preferences when requesting a houseboat quote.",
    "style": "Beaches & backwaters"
  },
  {
    "name": "Kedarnath",
    "type": "Pilgrimage",
    "image": "kedarnath.webp",
    "alt": "Kedarnath Temple against snow-covered peaks",
    "text": "Travel through the Mandakini Valley towards Gaurikund, the starting point for the mountain walk to Kedarnath Temple beneath the snow peaks.",
    "badge": "Uttarakhand",
    "icon": "pin",
    "route": "Guptkashi · Gaurikund · Kedarnath",
    "extra": "Consider a stop at Vishwanath Temple in Guptkashi or a quiet evening in the valley before travelling on to Gaurikund.",
    "tip": "Discuss walking requirements and overnight stays before booking transfers. Keep time for registration and possible changes to mountain access.",
    "style": "Pilgrimage"
  },
  {
    "name": "Northeast India",
    "type": "Holidays",
    "image": "northeast-india.webp",
    "alt": "Waterfalls cascading over lush cliffs in Meghalaya",
    "text": "Explore Assam and Meghalaya, from the banks of the Brahmaputra in Guwahati to Shillong’s cafés, the waterfalls of Sohra and the Umngot River at Dawki.",
    "badge": "6 Nights / 7 Days",
    "icon": "time",
    "route": "Guwahati · Shillong · Sohra · Dawki",
    "extra": "Add a lakeside break at Umiam or ask about the walks to Meghalaya’s living root bridges. Some visits involve many steps.",
    "tip": "Choose a waterfall trip or a day on the river as your priority. River clarity and boating conditions vary with rainfall.",
    "style": "Nature"
  },
  {
    "name": "12 Jyotirlinga Yatra",
    "type": "Pilgrimage",
    "image": "12-jyotirlinga-yatra.webp",
    "alt": "Somnath Temple overlooking the Arabian Sea",
    "text": "Visit the twelve Shiva shrines in regional groups, from Somnath on the Gujarat coast to Kashi Vishwanath beside the Ganga and Rameswaram in Tamil Nadu.",
    "badge": "12 temples",
    "icon": "pin",
    "route": "Somnath · Ujjain · Kashi · Rameswaram",
    "extra": "Pair Mahakaleshwar in Ujjain with Omkareshwar on the Narmada, or explore the Maharashtra circuit of Trimbakeshwar, Bhimashankar and Grishneshwar.",
    "tip": "Tell us which shrines you have already visited. We can plan shorter circuits and keep the Kedarnath leg separate for seasonal access.",
    "style": "Pilgrimage"
  },
  {
    "name": "South India",
    "type": "Holidays",
    "image": "south-india.webp",
    "alt": "Colourful temple towers in Madurai, Tamil Nadu",
    "text": "Admire the painted towers of Madurai’s Meenakshi Temple, cross the sea to Rameswaram and watch the sunrise on the coast at Kanyakumari.",
    "badge": "6 Nights / 7 Days",
    "icon": "time",
    "route": "Madurai · Rameswaram · Kanyakumari",
    "extra": "Explore the pillared corridors of Ramanathaswamy Temple. For a coastal detour, ask about the road to Dhanushkodi between stretches of blue water.",
    "tip": "Share your preferred darshan times and how much time to leave for meals and rest between towns.",
    "style": "Heritage"
  },
  {
    "name": "Amarnath Yatra",
    "type": "Pilgrimage",
    "image": "amarnath-yatra.webp",
    "alt": "Pilgrims approaching the Amarnath cave in the mountains of Kashmir",
    "text": "Plan your journey from Srinagar to the Amarnath cave through Pahalgam or Baltal, with transfers and overnight stops matched to your registered route.",
    "badge": "Seasonal yatra",
    "icon": "pin",
    "route": "Srinagar · Pahalgam or Baltal · Holy Cave",
    "extra": "If you have extra days in Kashmir, consider a shikara ride on Dal Lake or a quiet stay in Pahalgam after the pilgrimage.",
    "tip": "Share the date and route on your yatra permit before arranging transfers. Confirm registration and current access requirements with the shrine board.",
    "style": "Pilgrimage"
  },
  {
    "name": "Himachal Pradesh",
    "type": "Holidays",
    "image": "himachal.jpg",
    "alt": "Snow-capped Himalayan peaks and a green mountain meadow",
    "text": "Stroll along Shimla’s Ridge and Mall Road, follow the Beas Valley towards Manali and spend a day among the mountain views of Solang Valley.",
    "badge": "5 Nights / 6 Days",
    "icon": "time",
    "route": "Shimla · Manali · Solang Valley",
    "extra": "Walk through the cedar trees around Hadimba Temple or stop for a leisurely lunch in Old Manali. Ask which valley activities are available on your dates.",
    "tip": "Keep the road journey between Shimla and Manali free of long sightseeing stops, especially if you are travelling with children.",
    "style": "Mountains"
  },
  {
    "name": "Mallikarjun Jyotirlinga",
    "type": "Pilgrimage",
    "image": "mallikarjun-jyotirlinga.webp",
    "alt": "Nandi and a temple tower from the Divine Darshan tour poster",
    "text": "Visit the Mallikarjuna and Bhramaramba shrines in Srisailam, then take in the Krishna River at Pathala Ganga amid the forested Nallamala hills.",
    "badge": "4 Nights / 5 Days",
    "icon": "time",
    "route": "Srisailam Temple · Krishna River",
    "extra": "Leave time to explore the temple complex between darshan and the river visit. Ask about an evening near the temple if you prefer a slower pace.",
    "tip": "Check the next Divine Darshan group departure with Bhavika and ask about the pickup point, room sharing and meals.",
    "style": "Pilgrimage"
  },
  {
    "name": "Agra",
    "type": "Holidays",
    "image": "tajmahal.jpg",
    "alt": "The Taj Mahal and its reflecting pool in Agra",
    "text": "See the marble of the Taj Mahal in the morning light, explore the red sandstone courtyards of Agra Fort and enjoy a view across the Yamuna from Mehtab Bagh.",
    "badge": "1 Night / 2 Days",
    "icon": "time",
    "route": "Taj Mahal · Agra Fort · Mehtab Bagh",
    "extra": "Look for floral stone inlay at the Taj Mahal and ask about a craft demonstration in the city. For a longer stay, consider Fatehpur Sikri.",
    "tip": "Choose your Taj Mahal visit first and check opening days before booking trains. An overnight stay makes an early start easier.",
    "style": "Heritage"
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

let selectedType='All Trips', expanded=false;
const pageSize=6;
function renderTrips(){
  const items=trips.map((t,i)=>({t,i})).filter(({t})=>selectedType==='All Trips'||selectedType===t.type);
  const count=items.length;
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
        <details class="trip-notes">
          <summary>Travel tips<span class="sr-only"> for ${t.name}</span></summary>
          <p>${t.extra}</p><strong>Planning your visit</strong><p>${t.tip}</p>
        </details>
        <div class="card-bottom"><span>${t.style}</span><button class="quote" data-index="${i}" aria-label="Request a quote for ${t.name}">Request Quote</button></div>
      </div>
    </article>`
  ).join('');
  const more=$('#show-trips');
  more.parentElement.hidden=count<=pageSize;
  more.setAttribute('aria-expanded',expanded);
  more.innerHTML=(expanded?'Show fewer trips':'Show all '+count+' trips')+icon('next');
  $$('#filters button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===selectedType));
}
$('#show-trips').onclick=()=>{
  expanded=!expanded;
  renderTrips();
  if(!expanded){
    $('#trips').scrollIntoView({block:'start'});
    $('#filters button').focus({preventScroll:true});
  }
  else{
    const firstNew=$$('#cards .card')[pageSize];
    firstNew.scrollIntoView({block:'start'});
    firstNew.querySelector('button').focus({preventScroll:true});
  }
};
$$('#filters button').forEach(btn=>btn.onclick=()=>{
  selectedType=btn.textContent;
  expanded=selectedType!=='All Trips';
  renderTrips();
});
$$('a[href="#trips"]').forEach(a=>a.addEventListener('click',()=>{selectedType='All Trips';expanded=true;renderTrips()}));
$('#cards').onclick=e=>{
  const button=e.target.closest('button.quote');
  if(button)requestQuote(trips[button.dataset.index].name);
};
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

// Each quadrant of the local image holds a separate travel scene.
const photos=[
  {name:'Kashmir',trip:'Kashmir',alt:'A family among the hills and snow peaks of Kashmir'},
  {name:'Kerala',trip:'Kerala',alt:'Three friends on the backwaters near Alleppey'},
  {name:'Jaipur',trip:'Rajasthan',alt:'A group enjoying a sunny courtyard in Jaipur'},
  {name:'Goa',trip:'Goa',alt:'Friends walking together on a palm-lined beach in Goa'}
];
const viewer=$('#album-viewer');
let photoIndex=0, resumeSlides=false;
function drawPhoto(index){
  photoIndex=(index+photos.length)%photos.length;
  const photo=photos[photoIndex];
  const trip=trips.find(t=>t.name===photo.trip);
  $('#photo-frame').dataset.photo=photoIndex;
  $('#photo-frame').setAttribute('aria-label','AI illustration. '+photo.alt);
  $('#photo-name').textContent=photo.name;
  $('#photo-description').textContent=trip.text;
}
function addPhoto(container,index){
  const photo=photos[index];
  const button=document.createElement('button');
  button.type='button';
  button.setAttribute('aria-label','Open '+photo.name+' group travel illustration');
  button.setAttribute('aria-haspopup','dialog');
  const art=document.createElement('span');
  art.className='scene-photo';
  art.dataset.photo=index;
  const caption=document.createElement('span');
  caption.className='photo-label';
  caption.textContent=photo.name;
  button.append(art,caption);
  button.onclick=()=>{
    resumeSlides=playing;
    setPlayback(false);
    drawPhoto(index);
    viewer.showModal();
    viewer.scrollTop=0;
  };
  container.append(button);
}
[0,1,3].forEach(i=>addPhoto($('.postcards'),i));
[2,3,0,1].forEach(i=>addPhoto($('#album'),i));
viewer.querySelector('.poster-bar button').onclick=()=>viewer.close();
viewer.addEventListener('close',()=>{if(resumeSlides)setPlayback(true)});
viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
$('#photo-prev').onclick=()=>drawPhoto(photoIndex-1);
$('#photo-next').onclick=()=>drawPhoto(photoIndex+1);
viewer.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();
    drawPhoto(photoIndex+(e.key==='ArrowRight'?1:-1));
  }
});
$('#photo-quote').onclick=()=>{
  viewer.close();
  requestQuote(photos[photoIndex].trip);
};
$('#share-trip').href=waURL('Hello Bhavika, I travelled with Dama Holidays and would like to share a review of my trip.');
