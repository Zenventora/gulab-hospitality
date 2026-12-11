(()=>{const headers=[...document.querySelectorAll('.site-header')];const onScroll=()=>headers.forEach(header=>header.classList.toggle('scrolled',window.scrollY>30));window.addEventListener('scroll',onScroll,{passive:true});onScroll();headers.forEach(header=>{const toggle=header.querySelector('.menu-toggle');const mobile=header.querySelector('.mobile-nav');if(!toggle||!mobile)return;/* Keep the fixed drawer outside the header's backdrop-filter stacking context. */if(mobile.parentElement!==document.body)document.body.append(mobile);const icon=open=>open?'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 6h18M3 12h18M3 18h18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';const setMenu=open=>{mobile.classList.toggle('open',open);document.body.classList.toggle('menu-open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation menu':'Open navigation menu');toggle.innerHTML=icon(open)};toggle.innerHTML=icon(false);toggle.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();setMenu(!mobile.classList.contains('open'))});mobile.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>setMenu(false)));document.addEventListener('keydown',event=>{if(event.key==='Escape'&&mobile.classList.contains('open')){setMenu(false);toggle.focus()}});document.addEventListener('click',event=>{if(mobile.classList.contains('open')&&!mobile.contains(event.target)&&!toggle.contains(event.target))setMenu(false)});window.addEventListener('resize',()=>{if(window.innerWidth>900)setMenu(false)},{passive:true})});const reveal=()=>{const els=document.querySelectorAll('.reveal');if(!('IntersectionObserver'in window)){els.forEach(e=>e.classList.add('is-visible'));return}const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}}),{threshold:.12});els.forEach(e=>io.observe(e))};reveal();const galleryImages=[...document.querySelectorAll('.gallery-grid img')];if(galleryImages.length){const dialog=document.createElement('dialog');dialog.className='gallery-lightbox';dialog.setAttribute('aria-label','Image gallery');dialog.innerHTML='<button class="lightbox-close" type="button" aria-label="Close image viewer">×</button><button class="lightbox-prev" type="button" aria-label="Previous image">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="lightbox-next" type="button" aria-label="Next image">›</button>';document.body.append(dialog);const img=dialog.querySelector('img'),caption=dialog.querySelector('figcaption');let index=0;const show=i=>{index=(i+galleryImages.length)%galleryImages.length;const source=galleryImages[index];img.src=source.currentSrc||source.src;img.alt=source.alt||'Property photograph';caption.textContent=source.alt||'Property photograph'};galleryImages.forEach((source,i)=>{source.tabIndex=0;source.setAttribute('role','button');source.setAttribute('aria-label','Open image: '+(source.alt||'Property photograph'));source.addEventListener('click',()=>{show(i);dialog.showModal()});source.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show(i);dialog.showModal()}})});dialog.querySelector('.lightbox-close').addEventListener('click',()=>dialog.close());dialog.querySelector('.lightbox-prev').addEventListener('click',()=>show(index-1));dialog.querySelector('.lightbox-next').addEventListener('click',()=>show(index+1));dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1)})}const homeHero=document.querySelector('.home-page .hero-media img');if(homeHero){const slides=[{src:'/images/cloudskype/FACADE-20261205T053429Z-1-001/FACADE/5.avif',name:'Cloudskape',alt:'Cloudskape property exterior'},{src:'/images/cloudskype/FACADE-20261205T053429Z-1-001/FACADE/2.avif',name:'Cloudskape',alt:'Cloudskape property view'},{src:'/images/cloudskype/FACADE-20261205T053429Z-1-001/FACADE/7.avif',name:'Cloudskape',alt:'Cloudskape hospitality property'},{src:'/images/serenity%20suites/room/serenityimg3.jpeg',name:'Serenity Suites',alt:'Serenity Suites accommodation'},{src:'/images/serenity%20suites/room/serenityimg2.jpeg',name:'Serenity Suites',alt:'Serenity Suites room'},{src:'/images/serenity%20suites/room/serenityimg4.jpeg',name:'Serenity Suites',alt:'Serenity Suites stay'},{src:'/images/DeSanthosh%20Residency/DeSanthosh%20Residency/Room%20Photos/Suite%20Room%2001.jpg',name:'DeSanthosh Residency',alt:'DeSanthosh Residency suite room'},{src:'/images/DeSanthosh%20Residency/DeSanthosh%20Residency/Room%20Photos/Deluxe%20Room%2001.jpg',name:'DeSanthosh Residency',alt:'DeSanthosh Residency deluxe room'},{src:'/images/DeSanthosh%20Residency/DeSanthosh%20Residency/Room%20Photos/Reception.jpg',name:'DeSanthosh Residency',alt:'DeSanthosh Residency reception'}];let slideIndex=0;const label=document.createElement('span');label.className='hero-property-label';label.setAttribute('aria-live','polite');label.textContent=slides[0].name;const caption=document.querySelector('.home-page .hero-caption');if(caption)caption.insertAdjacentElement('beforebegin',label);if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){slides.slice(1).forEach(slide=>{const preload=new Image();preload.src=slide.src});const changeSlide=()=>{const nextIndex=(slideIndex+1)%slides.length;const slide=slides[nextIndex];const preload=new Image();preload.onload=()=>{homeHero.classList.add('hero-slide-changing');window.setTimeout(()=>{homeHero.src=slide.src;homeHero.alt=slide.alt;requestAnimationFrame(()=>homeHero.classList.remove('hero-slide-changing'))},350)};preload.src=slide.src;slideIndex=nextIndex;label.textContent=slide.name};window.setInterval(changeSlide,6000)}};document.querySelectorAll('.hero-booking-field').forEach(field=>{const control=field.querySelector('input[type="date"],select');if(!control)return;field.setAttribute('role','group');field.addEventListener('click',event=>{if(event.target===control)return;event.preventDefault();control.focus({preventScroll:true});if(typeof control.showPicker==='function'){try{control.showPicker()}catch(error){control.focus()}}});if(control.matches('input[type="date"]'))control.addEventListener('click',()=>{if(typeof control.showPicker==='function'){try{control.showPicker()}catch(error){control.focus()}}})});

const localToday=()=>{const now=new Date();return new Date(now.getTime()-now.getTimezoneOffset()*60000).toISOString().slice(0,10)};
const addIsoDays=(iso,days)=>{if(!iso)return '';const [y,m,d]=iso.split('-').map(Number);const date=new Date(Date.UTC(y,m-1,d+days));return date.toISOString().slice(0,10)};
const setDatePair=(form,requirePair=false)=>{
 const checkin=form.elements.namedItem('checkin'),checkout=form.elements.namedItem('checkout'),travelDate=form.elements.namedItem('travelDate');
 const today=localToday();
 if(travelDate){travelDate.min=today;travelDate.setCustomValidity('')}
 if(!checkin||!checkout){return ()=>{if(travelDate)travelDate.setCustomValidity(travelDate.value&&travelDate.value<localToday()?'Travel date cannot be in the past.':'');return !travelDate||!travelDate.validationMessage}}
 checkin.min=today;
 const sync=()=>{
  const minCheckout=checkin.value?addIsoDays(checkin.value,1):addIsoDays(today,1);
  checkout.min=minCheckout;
  if(checkout.value&&checkout.value<minCheckout)checkout.value='';
  checkin.setCustomValidity(checkin.value&&checkin.value<today?'Check-in cannot be in the past.':'');
  checkout.setCustomValidity(checkout.value&&checkout.value<today?'Check-out cannot be in the past.':'');
  if(checkin.value&&checkout.value&&checkout.value<=checkin.value)checkout.setCustomValidity('Check-out must be at least one day after check-in.');
  else if(checkout.value&&checkout.value<minCheckout)checkout.setCustomValidity('Choose a check-out date at least one day after check-in.');
 };
 checkin.addEventListener('change',sync);checkin.addEventListener('input',sync);checkout.addEventListener('change',sync);checkout.addEventListener('input',sync);
 form.addEventListener('reset',()=>setTimeout(sync,0));sync();
 return ()=>{
  sync();
  if(requirePair&&Boolean(checkin.value)!==Boolean(checkout.value)){(checkin.value?checkout:checkin).setCustomValidity('Please select both check-in and check-out dates.');return false}
  if(checkin.value&&checkin.value<today){checkin.setCustomValidity('Check-in cannot be in the past.');return false}
  if(checkout.value&&checkout.value<today){checkout.setCustomValidity('Check-out cannot be in the past.');return false}
  if(checkin.value&&checkout.value&&checkout.value<=checkin.value){checkout.setCustomValidity('Check-out must be at least one day after check-in.');return false}
  if(travelDate&&travelDate.value&&travelDate.value<today){travelDate.setCustomValidity('Travel date cannot be in the past.');return false}
  return true;
 };
};
document.querySelectorAll('.hero-booking-bar select[name="adults"]').forEach(select=>{
 if(select.dataset.customized)return;select.dataset.customized='true';
 const wrap=document.createElement('div');wrap.className='booking-custom-select';
 const trigger=document.createElement('button');trigger.type='button';trigger.className='booking-custom-select-trigger';trigger.setAttribute('aria-haspopup','listbox');trigger.setAttribute('aria-expanded','false');
 const list=document.createElement('div');list.className='booking-custom-select-list';list.setAttribute('role','listbox');list.hidden=true;
 const options=[...select.options].map(option=>{const item=document.createElement('button');item.type='button';item.className='booking-custom-select-option';item.setAttribute('role','option');item.setAttribute('aria-selected',String(option.value===select.value));item.textContent=option.textContent;item.addEventListener('click',()=>{select.value=option.value;select.dispatchEvent(new Event('change',{bubbles:true}));close();trigger.focus()});list.append(item);return item});
 const refresh=()=>{trigger.textContent=select.selectedOptions[0]?.textContent||'Choose guests';options.forEach((item,i)=>item.setAttribute('aria-selected',String(select.options[i].value===select.value)))};
 const close=()=>{list.hidden=true;trigger.setAttribute('aria-expanded','false');wrap.classList.remove('is-open')};
 trigger.addEventListener('click',()=>{const open=list.hidden;list.hidden=!open;trigger.setAttribute('aria-expanded',String(open));wrap.classList.toggle('is-open',open)});
 trigger.addEventListener('keydown',event=>{if(['ArrowDown','Enter',' '].includes(event.key)){event.preventDefault();list.hidden=false;trigger.setAttribute('aria-expanded','true');options[0]?.focus()}});
 list.addEventListener('keydown',event=>{const current=options.indexOf(document.activeElement);if(event.key==='Escape'){event.preventDefault();close();trigger.focus()}else if(event.key==='ArrowDown'){event.preventDefault();options[Math.min(options.length-1,current+1)]?.focus()}else if(event.key==='ArrowUp'){event.preventDefault();if(current<=0){close();trigger.focus()}else options[current-1]?.focus()}});
 document.addEventListener('click',event=>{if(!wrap.contains(event.target))close()});
 select.addEventListener('change',refresh);
 select.classList.add('booking-native-select');select.tabIndex=-1;select.setAttribute('aria-hidden','true');select.parentNode.insertBefore(wrap,select);wrap.append(trigger,list,select);refresh();
});
document.querySelectorAll('[data-quick-booking]').forEach(quick=>{
 const checkDates=setDatePair(quick,true);
 quick.addEventListener('submit',event=>{
  event.preventDefault();
  const values=new FormData(quick),kind=quick.dataset.quickKind;
  const datesValid=checkDates();if(!quick.reportValidity()||!datesValid)return;
  if(kind==='parent'){const params=new URLSearchParams();['checkin','checkout','adults'].forEach(key=>{const value=values.get(key);if(value)params.set(key,value)});location.href='/contact/?'+params.toString()+'#enquiry';return}
  const section=document.querySelector(kind==='travel'?'#travel-enquiry':'#enquiry');
  const target=section?.querySelector('[data-enquiry-form]');if(!target)return;
  const mapping=kind==='travel'?{destination:'destination',travelDate:'travelDate',travellers:'travellers'}:{checkin:'checkin',checkout:'checkout',adults:'adults'};
  Object.entries(mapping).forEach(([source,name])=>{const field=target.elements.namedItem(name),value=values.get(source);if(field&&value!==null){field.value=value;field.dispatchEvent(new Event('change',{bubbles:true}))}});
  if(kind==='stay'){const children=target.elements.namedItem('children'),rooms=target.elements.namedItem('rooms');if(children&&!children.value)children.value='0';if(rooms&&!rooms.value)rooms.value='1'}
  const opener=document.createElement('a');opener.href=kind==='travel'?'#travel-enquiry':'#enquiry';opener.hidden=true;document.body.append(opener);opener.click();opener.remove();
 });
});
document.querySelectorAll('[data-enquiry-form]').forEach(form=>{
 const checkDates=setDatePair(form,false);
 form.addEventListener('submit',e=>{
  e.preventDefault();
  const datesValid=checkDates();if(!form.reportValidity()||!datesValid){const status=form.querySelector('.status-message');if(status)status.textContent='Please check your travel dates. Past dates are unavailable and check-out must be after check-in.';return}
  const data=new FormData(form),cfg=window.GULAB_CONFIG||{};
  const fields=[['Name',data.get('name')],['Mobile',data.get('phone')],['Email',data.get('email')],['Enquiry type',data.get('enquiryType')||'General enquiry'],['Property',form.dataset.property||'Not specified'],['Check-in',data.get('checkin')],['Check-out',data.get('checkout')],['Adults',data.get('adults')],['Children',data.get('children')],['Rooms',data.get('rooms')],['Destination',data.get('destination')],['Travel date',data.get('travelDate')],['Duration',data.get('duration')],['Starting location',data.get('startLocation')],['Travellers',data.get('travellers')],['Interests',data.get('interests')],['Message',data.get('message')]];
  const message='NEW WEBSITE ENQUIRY\n\n'+fields.filter(x=>x[1]!==null&&x[1]!==undefined&&String(x[1]).trim()!=='').map(x=>x[0]+': '+x[1]).join('\n');
  const phone=cfg.whatsapp?.[form.dataset.route||'main'],status=form.querySelector('.status-message');
  if(!phone){if(status)status.textContent='The enquiry destination is not configured yet. Please use the phone or email contact shown on this page. No message has been sent.';return}
  const url='https://wa.me/'+String(phone).replace(/\D/g,'')+'?text='+encodeURIComponent(message);
  if(status)status.textContent='Opening WhatsApp with your enquiry details. Review the message and press Send. Your enquiry is not confirmed until the team responds.';
  window.location.assign(url);
 });
});

document.addEventListener('click',event=>{
 const trigger=event.target.closest('a[href="#enquiry"],a[href="#travel-enquiry"],a[href="/contact/"],a[href="/contact/#enquiry"]');
 if(!trigger)return;
 const isParentLink=trigger.getAttribute('href')==='/contact/'||trigger.getAttribute('href')==='/contact/#enquiry';
 let section=document.querySelector(trigger.getAttribute('href')==='#travel-enquiry'?'#travel-enquiry':'#enquiry');
 let form=section?.querySelector('[data-enquiry-form]');
 if(!form&&isParentLink){
  const contactUrl=new URL('/contact/',location.origin);
  if(location.pathname!=='/contact/'){location.href=contactUrl.href+'#enquiry';return}
 }
 if(!form)return;
 event.preventDefault();
 let dialog=document.querySelector('.gh-enquiry-dialog');
 if(!dialog){
  dialog=document.createElement('dialog');
  dialog.className='gh-enquiry-dialog';
  dialog.setAttribute('aria-label','Plan your stay and send an enquiry');
  dialog.innerHTML='<div class="gh-enquiry-layout"><aside class="gh-enquiry-aside"><div class="gh-enquiry-aside-kicker">STAY FOLIO</div><h2 class="gh-enquiry-aside-title">Your stay at <span class="gh-enquiry-property-name">Gulab Hospitality</span></h2><p class="gh-enquiry-aside-intro">Share your plans and let our hospitality team help shape your stay.</p><img class="gh-enquiry-aside-image" alt="" /><div class="gh-enquiry-summary"><div><span>Duration of stay</span><strong data-summary="duration">—</strong></div><div><span>Rooms</span><strong data-summary="rooms">1 Room</strong></div><div><span>Guests</span><strong data-summary="guests">To be confirmed</strong></div></div><div class="gh-enquiry-estimate"><span>Stay details</span><strong data-summary="dates">Choose your dates</strong><p>Availability and final rates are confirmed by the property team.</p></div><div class="gh-enquiry-assurance"><strong>♧ &nbsp; Concierge assurance</strong><p>Your enquiry is reviewed by the relevant team. No reservation is confirmed until availability and details are verified.</p></div></aside><section class="gh-enquiry-main"><button class="gh-enquiry-close" type="button" aria-label="Close enquiry form">×</button><div class="gh-enquiry-main-heading"><span class="eyebrow">PLAN YOUR STAY</span><h2>Send us your enquiry</h2><p>Tell us a little about your visit. Our team will get back to you.</p></div><div class="gh-enquiry-form-slot"></div><div class="gh-enquiry-policy"><span class="eyebrow">A NOTE FROM OUR TEAM</span><p>Sending an enquiry does not confirm a reservation. The property team will confirm availability, applicable rates and the next steps with you.</p></div></section></div>';
  document.body.append(dialog);
  dialog.querySelector('.gh-enquiry-close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('keydown',e=>{if(e.key==='Escape')dialog.close()});
 }
 const property=form.dataset.property||'Gulab Hospitality';
 const route=form.dataset.route||'main';
 const propertyName=dialog.querySelector('.gh-enquiry-property-name');
 const isTravel=route==='main'&&/Tours & Travels/i.test(property);
 propertyName.textContent=property;
 dialog.querySelector('.gh-enquiry-aside-title').firstChild.textContent=isTravel?'Your journey with ':'Your stay at ';
 dialog.querySelector('.gh-enquiry-aside-intro').textContent=isTravel?'Share your destination and travel plans. Our team will help you shape the journey.':'Share your plans and let our hospitality team help shape your stay.';
 if(isTravel){dialog.querySelector('.gh-enquiry-summary > div:nth-child(1) span').textContent='Travel date';dialog.querySelector('.gh-enquiry-summary > div:nth-child(2) span').textContent='Travellers';dialog.querySelector('.gh-enquiry-summary > div:nth-child(3) span').textContent='Destination';dialog.querySelector('.gh-enquiry-estimate > span').textContent='Journey details';}
 const image=dialog.querySelector('.gh-enquiry-aside-image');
 const source=document.querySelector('.hero-media img,.property-hero img,.hero img,.home-property-tile img,main img');
 if(source){image.src=source.currentSrc||source.src;image.alt=source.alt||property+' property';image.hidden=false}else{image.hidden=true}
 dialog.querySelector('.gh-enquiry-aside-title').setAttribute('aria-label','Your stay at '+property);
 if(!form.dataset.modalOrigin){
  const marker=document.createComment('Gulab enquiry form position');
  form.parentNode.insertBefore(marker,form);
  form.dataset.modalOrigin='true';
  form._ghModalMarker=marker;
 }
 dialog.querySelector('.gh-enquiry-form-slot').append(form);
 const query=new URLSearchParams(location.search);[['checkin','checkin'],['checkout','checkout'],['adults','adults']].forEach(([param,name])=>{const field=form.elements.namedItem(name);if(field&&query.get(param)&&!field.value){field.value=query.get(param);field.dispatchEvent(new Event('change',{bubbles:true}))}});const updateSummary=()=>{
  const data=new FormData(form);
  const checkin=data.get('checkin'),checkout=data.get('checkout');
  const rooms=data.get('rooms'),adults=data.get('adults'),children=data.get('children');
  const travelDate=data.get('travelDate'),travellers=data.get('travellers'),destination=data.get('destination');
  let duration='—';
  if(checkin&&checkout){const days=Math.round((new Date(checkout+'T00:00:00')-new Date(checkin+'T00:00:00'))/86400000);duration=days>0?days+' Night'+(days===1?'':'s'):'Check dates'}
  if(isTravel){dialog.querySelector('[data-summary="duration"]').textContent=travelDate||'Date to be confirmed';dialog.querySelector('[data-summary="rooms"]').textContent=travellers?(travellers+' Traveller'+(Number(travellers)===1?'':'s')):'To be confirmed';dialog.querySelector('[data-summary="guests"]').textContent=destination||'Destination to be confirmed';dialog.querySelector('[data-summary="dates"]').textContent=destination||'Share your destination';return}
  dialog.querySelector('[data-summary="duration"]').textContent=duration;
  dialog.querySelector('[data-summary="rooms"]').textContent=rooms?(rooms+' Room'+(Number(rooms)===1?'':'s')):'1 Room';
  const guestCount=(Number(adults)||0)+(Number(children)||0);
  dialog.querySelector('[data-summary="guests"]').textContent=guestCount?guestCount+' Guest'+(guestCount===1?'':'s'):'To be confirmed';
  dialog.querySelector('[data-summary="dates"]').textContent=checkin&&checkout?checkin+' — '+checkout:'Choose your dates';
 };
 if(!form.dataset.summaryBound){form.addEventListener('input',updateSummary);form.addEventListener('change',updateSummary);form.dataset.summaryBound='true'}
 updateSummary();
 if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
 const first=form.querySelector('input,select,textarea,button');if(first)first.focus();
 const restore=()=>{
  const marker=form._ghModalMarker;
  if(marker?.parentNode){marker.parentNode.insertBefore(form,marker);marker.remove()}
  form.removeAttribute('data-modal-origin');form._ghModalMarker=null;
 };
 dialog.addEventListener('close',restore,{once:true});
});if(location.pathname==='/contact/'&&location.hash==='#enquiry'){const openParentForm=()=>{const opener=document.createElement('a');opener.href='#enquiry';opener.hidden=true;document.body.append(opener);opener.click();opener.remove()};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',openParentForm,{once:true});else openParentForm()}

})();