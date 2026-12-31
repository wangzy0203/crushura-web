'use strict';
(()=>{
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const svg=(box,content,cls='')=>`<svg preserveAspectRatio="xMidYMid ${cls==='plant'||cls==='shop'?'slice':'meet'}" viewBox="${box}" class="${cls}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${content}</svg>`;
const path=d=>`<path d="${d}"/>`;
const circ=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}"/>`;
const icon=(i='arrow')=>svg('0 0 24 24',({search:circ(10,10,6.6)+path('M15 15l6 6'),arrow:path('M3 12H21M14 5l7 7-7 7'),out:path('M5 19L19 5M6 5h13v13'),down:path('M12 2v14m-6-6 6 6 6-6M3 16v5h18v-5'),up:path('M12 21V3m-6 6 6-6 6 6'),prev:path('M21 12H3m7-7-7 7 7 7'),close:path('M5 5L19 19M5 19L19 5'),chev:path('M6 9l6 6 6-6'),attach:path('M21 11l-9 9a6 6 0 0 1-8.5-8.5l9-9a4.1 4.1 0 0 1 5.8 5.8l-9 9a2.05 2.05 0 0 1-2.9-2.9l8.7-8.7'),badge:path('M5 2h14v15H5zM9 6h6M9 9h4M11 16l-1 6 4-2 3 2-1-6')+circ(13.5,14,3.3),cross:path('M12 3v18M3 12H21')})[i],'ico');
function machineLine(k){
let d={
jaw:path('M17 70H116V76H17ZM22 70V28L38 15H90L105 29V70H22ZM22 28H37L47 16M28 35H65L70 65H28Z M30 41H66M30 53H68M35 28H60L56 20H44L40 28M79 69v-9M98 68v-8M15 78h104')+circ(87,35,27)+circ(87,35,23)+circ(87,35,6)+seq(6,i=>`<g transform="rotate(${60*i} 87 35)">${circ(87,19,4)}</g>`),
cone:path('M28 10H98V19H28ZM31 20H95V29H31ZM23 29H103V33H23ZM26 33V59H99V33M32 59L27 67H98L94 59ZM20 67H106V74H20ZM22 41H103M26 55H101M27 58L14 61V68H22M102 48H119V63H101M114 49V62M56 45H73V51H56Z')+seq(9,i=>path(`M${31+i*8} 36v17M${31+i*8} 12v5`)),
screen:path('M11 16L118 31L113 60L6 45ZM15 13L118 27M11 25L114 40M11 36L113 50M13 47V54H27V49M93 58V62H107V60M7 71H32V75H7ZM88 71H113V75H88ZM46 49L56 63L66 52')+circ(57,37,12)+circ(57,37,7)+seq(5,i=>path(`M${24+18*i} ${20+i*2.5}l-3 20M13 ${55+3*i}l13 2`))+path('M94 64l13 1-13 2 13 2'),
belt:path('M14 54L111 13a8 8 0 0 1 7 15L21 69A8 8 0 0 1 14 54ZM35 64V75M105 35V75M93 39V75M25 75H113M39 61L93 75M37 75L92 40M112 29v39M11 46L100 8M110 68h8')+circ(114,20,4)+circ(17,62,4)+seq(8,i=>path(`M${23+i*10} ${51-i*4.2}l13 10v-14`)),
mill:path('M20 19H106V60H20ZM27 15H34V64H27ZM92 15H99V64H92ZM18 27H9V51H18M108 28h12v23h-12M10 52L5 70H26L22 59M105 61L101 70H124L119 52M5 71H125V76H5ZM44 21V58M81 20V58M45 33H79V46H45Z')+seq(8,i=>path(`M${36+i*7.5} 24h1M${36+i*7.5} 55h1`)),
mix:path('M9 17H110V24H9ZM15 25L24 63H99L106 25ZM24 63V73H30V64M93 64V73H99V64M10 73H113M104 31H120V54H101M111 31V54M115 31V54M23 32H98M26 54H96M58 25V63M31 16V10H48V16M72 16V10H92V16')+circ(41,43,10)+circ(41,43,4)+circ(78,43,10)+circ(78,43,4),
pulley:circ(82,40,26)+circ(82,40,21)+circ(82,40,7)+path('M81 14H31Q10 16 10 40T31 66H81M89 36H123V44H89M24 17L18 60M37 15L30 65M49 15L43 65M60 15L54 65M12 68H107V74H12Z'),
chute:path('M16 9H112L97 50H78V60H52V50H30ZM22 17H106M28 32H102M29 18L34 32L43 48M96 18L91 32L84 48M14 61H115A7 7 0 0 1 115 75H14A7 7 0 0 1 14 61Z')+seq(6,i=>circ(14+20*i,68,4))
}[k];
return svg('0 0 130 84',d,'tech');
}
const {categories:cats, lines, groups, machines, parts}=CATALOG;
const pad=n=>String(n).padStart(2,'0');
const join=(a,fn)=>a.map(fn).join('');
const partBy=c=>parts.find(x=>x.code===c);
const machineBy=n=>machines.find(x=>x.pos===n);
const atStation=n=>parts.filter(x=>x.pos===n);
const groupOf=p=>groups[Number(p.group)-1];
const partURL=c=>'/parts/'+partBy(c).slug+'/';
const machineURL=n=>'/machines/'+machineBy(n).slug+'/';
const cutout=(obj,alt='')=>'<img src="/assets/catalog/'+(obj.code?'p'+obj.code:'m'+obj.pos)+'.webp" alt="'+alt+'" width="'+obj.width+'" height="'+obj.height+'" loading="lazy" decoding="async">';
const go=(url,label,cl='',attr='')=>`<a href="${url}" class="${cl}" ${url.endsWith(".pdf")?'target="_blank" rel="noopener"':""} ${attr}>${label}</a>`;
const action=(label,attr,cl='')=>`<button data-clarity-mask="true" type="button" class="${cl}" ${attr}>${label}</button>`;
const eyebrow=s=>`<div class="eye">${s}</div>`;
const heading=(label,title)=>`<div class="head">${eyebrow(label)}<h2>${title}</h2></div>`;
const coded=p=>`<span class="code">${p.code}</span> <b>${p.name}</b>`;
const option=(value,label)=>({value:String(value),label});
const opts=(items,val)=>join(items,o=>'<option value="'+o.value+'" '+(o.value===val?'selected':'')+'>'+o.label+'</option>');
const addButton=(p,s="+ Fit-Check",cl='add')=>action(s,`data-add="${p.code}" data-label="${s}" aria-pressed="false"`,cl);
const stationLinks=[[6,7,13,16],[6,7,16,19],[16,17,18,30]];
const drawings={6:'jaw',7:'cone',13:'screen',16:'belt',17:'pulley',18:'chute',19:'mill',30:'mix'};
const stationsForLine=i=>machines.filter(m=>i<0||atStation(m.pos).some(p=>groupOf(p).lines.includes(i)));
const stationOptions=i=>[option('',"Select Machine"),...stationsForLine(i).map(m=>option(m.pos,m.name))];
const stationName=(i,n)=>n===16&&i!==2?"Belt Conveyor & Transfer":machineBy(pad(n)).name;
function flow(i=0,num=6){
 const pos=pad(num),name=stationName(i,num),belt=(num===16&&i!==2);
 const list=belt?['15B','16A','18','19B'].map(partBy):atStation(pos);
 return `<div class="row">${heading("FIND BY MACHINE","Start from Your Equipment")}<div class="tabs">${join(lines.slice(0,3),(t,j)=>action(t,`data-line="${j}" aria-pressed="${j===i}"`,'tab'))}</div></div>
 <div class="pipeline blueprint">${join(stationLinks[i],(n,j)=>action(`<span class="mono">${pad(j+1)}</span>${machineLine(drawings[n])}<strong>${stationName(i,n)}</strong>${j<3?'<i>'+icon()+'</i>':''}`,`data-station="${n}" aria-pressed="${n===num}"`,'node'))}</div>
 <div class="outcome" aria-live="polite"><div class="caption"><span class="mono">p. ${belt?'16–18':pos}</span>${go(machineURL(pos),`<h3>${name}</h3><span class="link">${"View Parts →"}</span>`)}</div>
 <div class="quick-parts n${list.length}">${join(list,p=>go(partURL(p.code),`<div class="shot">${cutout(p,'')}</div><div class="keytxt">${coded(p)}</div>`,'part'))}</div></div>`;
}
const resultCount=n=>"Showing <N> of 68 representative parts".replace('<N>',n);
const $=(s,root=document)=>root.querySelector(s), all=(s,root=document)=>Array.from(root.querySelectorAll(s));
const page=document.body.dataset.page, params=new URLSearchParams(location.search);
let cat=Number(params.get('cat'))-1,line=Number(params.get('line'))-1;
if(!cats[cat])cat=-1;
if(!lines[line])line=-1;
const norm=s=>s.trim().toLowerCase().replace(/[^a-z0-9]+/g,'');
function matchPart(p,q) {
 if(/^\d{2}[a-z]?$/.test(q)&&partBy(q.toUpperCase()))return norm(p.code)===q;
 const m=machineBy(p.pos);
 return !q||[p.code,p.name,m.name,'p.'+m.pos,p.code+' '+p.name,cats[m.category]].some(v=>norm(v).includes(q));
}
function filterProducts(){
 const q=norm($('#product-search').value);
 const hits=parts.filter(p=>(cat<0||groupOf(p).category===cat)&&(line<0||groupOf(p).lines.includes(line))&&matchPart(p,q));
 for(const b of all('[data-filter]')) b.setAttribute('aria-pressed',String(Number(b.dataset.id)===(b.dataset.filter==='cat'?cat:line)));
 $('#result-count').textContent=resultCount(hits.length);
 const visible=new Set(hits.map(p=>p.code));
 for(const card of all('.directory [data-code]'))card.hidden=!visible.has(card.dataset.code);
 $('#no-results').hidden=hits.length!==0;
 syncButtons();
 const u=new URL(location.href);
 u.searchParams.delete('q');
 for(const [k,v] of [['cat',cat+1],['line',line+1]]) v?u.searchParams.set(k,pad(v)):u.searchParams.delete(k);
 if(u.href!==location.href)try{history.replaceState(null,'',u.href)}catch{}
}
const storageKey='crushura.fit-check.v1';
function loadCart(){
 try{
 const saved=JSON.parse(localStorage.getItem(storageKey)||'[]');
 return Array.isArray(saved)?Array.from(new Set(saved.filter(c=>partBy(c)))):[];
 }catch{return []}
}
const production=location.protocol==='https:'&&['crushura.com','www.crushura.com'].includes(location.hostname);
const fromPage=['model','part','code'].map(key=>
 (params.get(key)||'').replace(/[\s\x00-\x1f\x7f]+/g,' ').trim().slice(0,240)
).filter(Boolean);
let cart=loadCart();
function syncButtons(){
 for(const n of all('.req span')){const base=n.dataset.label||'Request Quote';n.textContent=base+(cart.length?' ('+cart.length+')':'');}
 for(const b of all('[data-add]')){
 const chosen=cart.includes(b.dataset.add);
 b.setAttribute('aria-pressed',String(chosen)); b.textContent=chosen?(b.dataset.added||"Added ✓"):b.dataset.label;
 }
}
function renderCart(){
 syncButtons();
 if(!$('#cart'))return;
 const items=cart.map(partBy);
 const emptyMsg=$('#cart').dataset.empty||"No parts added yet. Browse the catalog or enter part names directly in the form.";
 $('#cart').innerHTML=items.length?join(items,p=>`<div class="cart-row">${go(partURL(p.code),cutout(p,'')+'<span>'+coded(p)+'</span>')}${action(icon('close'),`data-remove="${p.code}" aria-label="× ${p.code} ${p.name}"`,'ico-btn')}</div>`):'<p>'+emptyMsg+'</p>';
 const context=$('#page-context');
 // Read-only context, never a fifth editable or submitted field.
 if(fromPage.length && params.get('model')?.trim()){
  const model=document.createElement('textarea');
  model.id='model';
  model.readOnly=true;
  model.rows=2;
  model.setAttribute('data-clarity-mask','true');
  model.setAttribute('aria-label',$('#cart').closest('section').querySelector('h2').textContent);
  model.value=fromPage.join(' · ');
  context.replaceChildren(model);
 }else context.textContent=fromPage.join(' · ');
 context.hidden=!fromPage.length;
 const selected=items.map(p=>p.code+' '+p.name+' ('+machineBy(p.pos).name+')');
 $('#rfq').elements.inferred_product.value=[...new Set([...fromPage,...selected])].join(' · ').slice(0,5000);
}
function changeCart(code,remove=false){
 if(!partBy(code))return;
 if(remove)cart=cart.filter(c=>c!==code);
 else if(!cart.includes(code)){
  cart.push(code);
  const part=partBy(code);
  if(['products','machine','part','system'].includes(page)){
   if(production)window.gtag?.('event','part_add_to_inquiry',{
    part_code:part.code,station_pos:part.pos,system_slug:CATALOG.systems[machineBy(part.pos).category]
   });
  }
 }
 try{localStorage.setItem(storageKey,JSON.stringify(cart))}catch{}
 renderCart();
}
addEventListener('storage',e=>{if(e.key===storageKey||!e.key){cart=loadCart();renderCart()}});
addEventListener('pageshow',e=>{if(e.persisted){cart=loadCart();renderCart()}});
const dialog=$('#search-dialog'),searchInput=$('#quick-search');
let adding=false;
function suggestions(){
 const q=norm(searchInput.value),results=$('.suggestions');
 searchInput.closest('.search').classList.toggle('filled',!!searchInput.value);
 const matches=parts.filter(p=>matchPart(p,q)).sort((a,b)=>Number(norm(b.code)===q)-Number(norm(a.code)===q));
 const ms=q&&!adding?machines.filter(m=>norm(m.name).includes(q)):[];
 results.innerHTML=join(ms,m=>go(machineURL(m.pos),cutout(m,'')+'<b>'+m.name+'</b><span class="mono">p. '+m.pos+'</span>','hit'))+
 join(matches,p=>`<div class="hit">${go(partURL(p.code),cutout(p,'')+'<span>'+coded(p)+'</span>')}${addButton(p)}</div>`)||go("/contact.html","No matching part code or name. Clear filters or send a worn-part photo for manual matching.",'empty');
 syncButtons();
}
function openSearch(menu=false,fromCart=false){
 adding=fromCart;
 searchInput.value='';
 dialog.classList.toggle('show-menu',menu);
 $('#menu').setAttribute('aria-expanded',String(menu));
 suggestions();dialog.showModal();dialog.scrollTop=0;
 if(!menu)searchInput.focus();
 else $('#close-search').focus();
}
dialog.addEventListener('close',()=>$('#menu').setAttribute('aria-expanded','false'));
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
$('#close-search').onclick=()=>dialog.close();
$('#open-search').onclick=()=>openSearch();
$('#menu').onclick=()=>openSearch(true);
searchInput.oninput=()=>{dialog.classList.remove('show-menu');suggestions()};
searchInput.onkeydown=e=>{
 if(e.key==='Enter'){
 e.preventDefault();const a=$('.suggestions a');if(a)a.click();
 }
};
function redrawMap(i,n,selector){
 $('#flow').innerHTML=flow(i,n);
 $(selector,$('#flow')).focus({preventScroll:true});
}
document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-add],[data-remove],[data-order],[data-filter],[data-line],[data-station]');
 if(!btn)return;
 const d=btn.dataset;
 if(d.order){changeCart(d.order);return}
 if(d.add){changeCart(d.add,cart.includes(d.add));return}
 if(d.remove){changeCart(d.remove,true);return}
 if(d.filter){if(d.filter==='cat')cat=+d.id;else line=+d.id;filterProducts();return}
 if(d.line)redrawMap(+d.line,[6,19,30][+d.line],`[data-line="${d.line}"]`);
 if(d.station)redrawMap(+$('.tab[data-line][aria-pressed=true]').dataset.line,+d.station,`[data-station="${d.station}"]`);
});
document.addEventListener('change',e=>{
 const el=e.target;
 if(!el.matches('.pick select'))return;
 el.closest('.pick').querySelector('span').textContent=el.selectedOptions[0].text;
 if(el.id==='quick-line'){
 const select=$('#quick-machine');
 select.innerHTML=opts(stationOptions(el.value===''?-1:Number(el.value)),'');
 select.closest('.pick').querySelector('span').textContent="Select Machine";
 }else if(el.id.startsWith('switch-'))location.assign(el.value);
});
if(page==='index'){
 $('.quick [type=submit]').disabled=false;
 $('.quick').onsubmit=e=>{
 e.preventDefault();const pos=$('#quick-machine').value;
 const i=Number($('#quick-line').value);
 if(pos)location.assign(machineURL(pos));
 else{redrawMap(i,[6,19,30][i],`[data-line="${i}"]`);$('#flow').scrollIntoView({block:'center'})}
 };
}
if(page==='products'){
 const q=$('#product-search');
 q.value=params.get('q')||'';
 q.oninput=()=>{q.closest('.search').classList.toggle('filled',!!q.value);filterProducts()};
 q.oninput();
}
if(page==='applications'){
 const mark=()=>all('.line-tabs a').forEach(a=>a.setAttribute('aria-current',a.hash===(location.hash||'#line-1')?'page':'false'));
 addEventListener('hashchange',mark);mark();
}
if(page==='contact'){
 $('#add-part').onclick=()=>openSearch(false,true);
 const rfq=$('#rfq'),submit=$('[type=submit]',rfq),label=$('span',submit),send=label.textContent;
 const feedback=$('#feedback'),fallback=$('#fallback'),copy=$('#copy-inquiry');
 const {email,whatsapp,form_loaded_at,page_url}=rfq.elements;
 page_url.value=$('meta[property="og:url"]').content;
 form_loaded_at.value=Date.now();
 let sent=false;
 addEventListener('pageshow',e=>{if(e.persisted){sent=false;submit.disabled=false}});
 const invalid='Please enter a valid Email or a WhatsApp / Phone number so we can reply.';
 const failed='We could not submit the form right now. Please email sales@crushura.com or message us on WhatsApp at +86 175 0399 6333.';
 function summary(){
  const fields=all('.field',rfq).map(label=>{
   const value=$('input,textarea',label).value.trim();
   return value?label.firstChild.textContent+': '+value:'';
  });
  return [...fields,rfq.elements.inferred_product.value].filter(Boolean).join('\n');
 }
 function show(message,direct=false){
  const details=$('#details');
  if(direct&&details){
   details.value=summary();
   if(message===failed)message='';
  }
  feedback.textContent=message;
  feedback.hidden=!message;
  fallback.hidden=!direct;
  (direct?fallback:feedback).scrollIntoView({block:'nearest'});
 }
 rfq.addEventListener('input',()=>{
  email.removeAttribute('aria-invalid');
  whatsapp.removeAttribute('aria-invalid');
  copy.setAttribute('aria-pressed','false');
  feedback.hidden=fallback.hidden=true;
 });
 copy.onclick=async()=>{
  const text=summary();
  try{await navigator.clipboard.writeText(text);copy.setAttribute('aria-pressed','true')}
  catch{copy.setAttribute('aria-pressed','false')}
 };
 rfq.onsubmit=async e=>{
  e.preventDefault();
  if(sent||submit.disabled)return;
  const address=email.value.trim(),phone=whatsapp.value.trim(),local=address.split('@')[0];
  const missing=!address&&!phone;
  const badEmail=address&&(!email.validity.valid||!/@[^@]+\.[a-z][a-z0-9-]*$/i.test(address)||
   local.length>64||local.startsWith('.')||local.endsWith('.')||local.includes('..'));
  const badPhone=phone&&(!/^\+?[0-9 ()./-]+$/.test(phone)||phone.replace(/\D/g,'').length<6);
  if(missing||badEmail||badPhone){
   if(missing||badEmail)email.setAttribute('aria-invalid','true');
   if(missing||badPhone)whatsapp.setAttribute('aria-invalid','true');
   show(invalid);
   (missing||badEmail?email:whatsapp).focus();
   return;
  }
  submit.disabled=true;
  label.textContent=submit.dataset.busy;
  rfq.setAttribute('aria-busy','true');
  feedback.hidden=fallback.hidden=true;
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),20000);
  try{
   if(!/^https?:$/.test(location.protocol))throw new Error();
   const selected=new Set(cart);
   for(const value of fromPage)if(partBy(value.toUpperCase()))selected.add(value.toUpperCase());
   const selectedLines=new Set([...selected].flatMap(code=>groupOf(partBy(code)).lines));
   const [first]=selectedLines;
   const productionLine=selectedLines.size===1?['aggregate','mineral','concrete'][first]:'other';
   const lead={form_location:'contact_page',production_line:productionLine||'other',
    parts_count:selected.size,has_part_code:selected.size?'yes':'no'};
   const response=await fetch(rfq.action,{
    method:'POST',headers:{Accept:'application/json'},
    body:new URLSearchParams(new FormData(rfq)),
    mode:'same-origin',redirect:'error',cache:'no-store',signal:controller.signal
   });
   const result=await response.json();
   if(response.status!==200||result.ok!==true){
    if(response.status===422||response.status===429){
     // Let a buyer with a skewed device clock retry against the server's time.
     if(result.error==='fast_submit_retry'&&Number.isSafeInteger(result.server_ms))form_loaded_at.value=result.server_ms;
     show(result.message||invalid,response.status===429);
     return;
    }
    throw new Error();
   }
   sent=true;
   show(result.message);
   if(rfq.elements.page_lang.value!=='en'){
    if(production)try{window.gtag?.('event','generate_lead',lead)}catch{}
    return;
   }
   // Keep the success path independent of tag availability and callback timing.
   let redirected=false;
   const finish=()=>{
    if(redirected)return;
    redirected=true;
    clearTimeout(backup);
    location.assign('/thank-you.html');
   };
   const backup=setTimeout(finish,400);
   if(!production||typeof window.gtag!=='function'){finish();return}
   try{
    window.gtag('event','generate_lead',{
     ...lead,event_timeout:400,event_callback:finish
    });
   }catch{finish()}
  }catch{
   show(failed,true);
  }finally{
   clearTimeout(timer);
   rfq.removeAttribute('aria-busy');
   label.textContent=send;
   submit.disabled=sent;
  }
 };
}
all('footer details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)for(const other of all('footer details'))if(other!==d)other.open=false}));
document.addEventListener('click',e=>{if(!e.target.closest('footer details'))for(const d of all('footer details'))d.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape')for(const d of all('footer details'))d.open=false});
renderCart();

})();
