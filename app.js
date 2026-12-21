'use strict';
(()=>{
const COPY = [
  [
    "Products",
    "By Machine",
    "Materials",
    "Applications",
    "Factory",
    "Catalog",
    "Request Quote",
    "Request Quote (2)",
    "Request Quote",
    "Replacement wear parts for mining, aggregate & concrete plants · Zhengzhou, Henan, China",
    "Categories",
    "Feeding & Crushing",
    "Screening & Sand Washing",
    "Belt Conveying",
    "Grinding & Mineral Processing",
    "Pumps & Filtration",
    "Concrete Batching Plant",
    "Lines",
    "Aggregate Crushing",
    "Mineral Processing",
    "Concrete Batching",
    "Belt Conveying",
    "Resources",
    "36-Page Catalog",
    "Materials Guide",
    "Fit-Check Form",
    "Company",
    "Factory & QC",
    "Contact",
    "© Crushura. Final dimensions and fitment confirmed per order."
  ],
  [
    "index.html",
    "",
    "WEAR & REPLACEMENT PARTS",
    "Wear Parts Built for Heavy Crushing & Mixing",
    "04B Mantle",
    "Hydraulic Cone Crusher",
    "Select Line",
    "Select Machine",
    "View Parts →",
    "FIND BY MACHINE",
    "Start from Your Equipment",
    "Aggregate Crushing",
    "Mineral Processing",
    "Concrete Batching",
    "p. 06",
    "View Parts →",
    "PRODUCT RANGE",
    "Six Core Wear-Part Categories",
    "Browse All 38 Groups →",
    "01",
    "Feeding & Crushing",
    "8 Groups",
    "Jaw plate · Mantle · Blow bar",
    "02",
    "Screening & Sand Washing",
    "6 Groups",
    "Screen mesh · PU panel · Wear shoes",
    "03",
    "Belt Conveying",
    "6 Groups",
    "Conveyor belt · Idler · Belt cleaner blade",
    "04",
    "Grinding & Mineral Processing",
    "6 Groups",
    "Mill shell liner · Grinding balls · Rotor",
    "05",
    "Pumps & Filtration",
    "5 Groups",
    "Slurry pump impeller · Filter cloth · Plate",
    "06",
    "Concrete Batching Plant",
    "7 Groups",
    "Mixer blade · Mixing arm · Shaft seal",
    "MATERIALS & WEAR LIFE",
    "Matched to Impact, Abrasion & Wet Duty",
    "Materials & Fit-Check Guide →",
    "High-Manganese Steel",
    "High impact · Jaw plate, mantle, bowl liner",
    "High-Chrome & Alloy Steel",
    "High abrasion · Mixer blade, impeller, blow bar",
    "Wear Plate & Ceramic",
    "Sliding chutes · Pan liner, skirt liner, ceramic liner",
    "Polyurethane & Rubber",
    "Screening & belts · PU panel, belt cleaner, skirt rubber",
    "MANUFACTURING BASE",
    "FAC-077",
    "Manufacturing facility overview",
    "FAC-012",
    "Structural fabrication bay",
    "1973",
    "Manufacturing heritage",
    "100,000 m²",
    "3 manufacturing sites",
    "400+",
    "Production & QC staff",
    "Fabrication, CNC machining, three-stage inspection, live video audit & export crating in Zhengzhou, China.",
    "FAC-039/035/037/041/042",
    "ISO 9001 / 14001 / 45001 scope: ball mills & crushers production and sales. Reference badges only.",
    "Tour Factory & Quality →",
    "Send a Drawing or Worn-Part Photo",
    "Get fitment confirmation, material recommendation, and export quote.",
    "Start Fit-Check RFQ",
    "Download 36-Page Catalog (PDF)",
    "Belt Conveyor & Transfer"
  ],
  [
    "products.html",
    "COMPLETE SPARE-PARTS DIRECTORY",
    "All 68 Representative Wear Parts",
    "6 categories, 38 part groups, and 31 equipment positions across crushing, mineral processing, and concrete batching lines.",
    "Search by part name, equipment, or catalog code (e.g. 03A, Jaw plate, Ball Mill)...",
    "All (68)",
    "All Lines",
    "Aggregate Crushing",
    "Mineral Processing",
    "Concrete Batching",
    "Belt Conveying",
    "Showing <N> of 68 representative parts",
    "No matching part code or name. Clear filters or send a worn-part photo for manual matching.",
    "03A",
    "Jaw plate",
    "PE Jaw Crusher · p. 06",
    "View Spec",
    "+ Fit-Check",
    "Added ✓",
    "Need a size or part not shown here? Send your drawing or worn-part dimensions for custom fit verification."
  ],
  [
    "machine.html",
    "By Machine (31 Positions)",
    "By Category (6 Categories)",
    "EQUIPMENT POSITION · CATALOG p. <XX>",
    "<Equipment Name>",
    "PE Jaw Crusher",
    "Common replaceable wear parts at this station. Confirmed series and dimensions are verified against drawings or worn samples before production.",
    "3:2",
    "Category: <Category>",
    "Line: <Production Line>",
    "Representative Parts: <N>",
    "Replaceable Wear Parts for This Station",
    "03A",
    "Jaw plate",
    "View Part Sheet →",
    "+ Add to Fit-Check",
    "14A",
    "Machine model compatibility confirmed per drawing or worn sample.",
    "28",
    "Impeller stage and pump model confirmed per drawing or nameplate.",
    "35",
    "Seal assembly structure confirmed per mixer model or worn sample.",
    "Back to All 68 Parts",
    "Open Full 36-Page Catalog (PDF)"
  ],
  [
    "part.html",
    "Home / Products / <Category> / <Equipment> / <Code> <Part Name>",
    "Catalog A · p. 06",
    "Fits: <Equipment Name>",
    "View all parts for this machine →",
    "CATALOG CODE <XX>",
    "<Part Name>",
    "Jaw plate",
    "Replaceable wear part for <Equipment Name>. Final dimensions, mounting hole layout, and alloy grade are verified before production.",
    "Part Category",
    "<Category Name>",
    "Equipment Position",
    "<Equipment Name> (Catalog p. <XX>)",
    "Production Line",
    "<Line(s)>",
    "Typical Material Family",
    "<Material Family> · Exact alloy grade and hardness range confirmed per order against your drawing and operating duty.",
    "Fitment Verification",
    "By customer drawing, OEM reference number, or worn-part measurement",
    "Export Packing",
    "ISPM-15 plywood crate with rust-preventive protection (or reinforced steel frame for heavy parts)",
    "Request Fit-Check Quote",
    "contact.html",
    "+ Add to Inquiry List",
    "What to Share for Accurate Fitment",
    "01 / Equipment Series",
    "Machine model or nameplate photo (e.g., PE series jaw crusher)",
    "02 / Key Dimensions",
    "Overall length, width, thickness, and bolt-hole center distances",
    "03 / Worn-Part Photos",
    "Front, back, and mounting-face photos next to a ruler or tape",
    "04 / Duty & Quantity",
    "Rock, ore, or concrete mix type, quantity, and destination port",
    "Other Wear Parts on This Machine",
    "03B Side guard",
    "03A Jaw plate"
  ],
  [],
  [],
  [],
  [],
  [
    "contact.html",
    "",
    "",
    "",
    "",
    "No parts added yet. Browse the catalog or enter part names directly in the form."
  ]
];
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
function sample(i){
return svg('0 0 70 40',[
seq(7,j=>path(`M${4+j*8} 34l11-28`)),
seq(6,j=>path(`M${2+j*9} 34l10-28M${2+j*9} 6l10 28`)),
seq(5,j=>path(`M${4+j*12} 6v28`))+path('M4 6h48M4 20h48M4 34h48'),
seq(4,j=>path(`M3 ${7+8*j}q7 -6 14 0t14 0t14 0t14 0`))
][i],'sample')
}

const {categories:cats, lines, groups, machines, parts, pdfs}=CATALOG;
const [nav,home,prod,mach,spec,mat,apps,fact,book,form]=COPY;
const pad=n=>String(n).padStart(2,'0');
const join=(a,fn)=>a.map(fn).join('');
const partBy=c=>parts.find(x=>x.code===c);
const machineBy=n=>machines.find(x=>x.pos===n);
const atStation=n=>parts.filter(x=>x.pos===n);
const groupOf=p=>groups[Number(p.group)-1];
const lineNames=p=>groupOf(p).lines.filter(x=>x!==3).map(x=>lines[x]).join(' · ');
const partURL=c=>'/part.html?code='+c;
const machineURL=n=>'/machine.html?pos='+n;
const catURL=c=>'/machine.html?cat='+pad(c+1);
const dirURL=(key,i)=>'products.html?'+key+'='+pad(i+1);
const pdf=i=>'/downloads/'+pdfs[i];
const img=(url,alt,attr='')=>`<img src="/assets/${url}" alt="${alt}" ${attr}>`;
const cutout=(obj,alt=obj.name)=>img('catalog/'+(obj.code?'p'+obj.code:'m'+obj.pos)+'.webp',alt,'width="768" height="512"');
const go=(url,label,cl='',attr='')=>`<a href="${url}" class="${cl}" ${url.endsWith(".pdf")?'target="_blank" rel="noopener"':""} ${attr}>${label}</a>`;
const action=(label,attr,cl='')=>`<button type="button" class="${cl}" ${attr}>${label}</button>`;
const eyebrow=s=>`<div class="eye">${s}</div>`;
const heading=(label,title)=>`<div class="head">${eyebrow(label)}<h2>${title}</h2></div>`;
const coded=p=>`<span class="code">${p.code}</span> <b>${p.name}</b>`;
const option=(value,label)=>({value:String(value),label});
const opts=(items,val)=>join(items,o=>`<option value="${o.value}" ${o.value===val?'selected':''}>${o.label}</option>`);
function picker(id,label,items,value='',prefix=''){
 const active=items.find(o=>o.value===value)||items[0];
 return `<label class="pick">${prefix}<span>${active.label}</span>${icon('chev')}<select id="${id}" aria-label="${label}">${opts(items,value)}</select></label>`;
}
const addButton=(p,s=prod[17],cl='add')=>action(s,`data-add="${p.code}" data-label="${s}" aria-pressed="false"`,cl);
const stationLinks=[[6,7,13,16],[6,7,16,19],[16,17,18,30]];
const drawings={6:'jaw',7:'cone',13:'screen',16:'belt',17:'pulley',18:'chute',19:'mill',30:'mix'};
const stationsForLine=i=>machines.filter(m=>i<0||atStation(m.pos).some(p=>groupOf(p).lines.includes(i)));
const stationOptions=i=>[option('',home[7]),...stationsForLine(i).map(m=>option(m.pos,m.name))];
const stationName=(i,n)=>n===16&&i!==2?home[73]:machineBy(pad(n)).name;
function flow(i=0,num=6){
 const pos=pad(num),name=stationName(i,num),belt=(num===16&&i!==2);
 const list=belt?['15B','16A','18','19B'].map(partBy):atStation(pos);
 return `<div class="row">${heading(home[9],home[10])}<div class="tabs">${join(lines.slice(0,3),(t,j)=>action(t,`data-line="${j}" aria-pressed="${j===i}"`,'tab'))}</div></div>
 <div class="pipeline blueprint">${join(stationLinks[i],(n,j)=>action(`<span class="mono">${pad(j+1)}</span>${machineLine(drawings[n])}<strong>${stationName(i,n)}</strong>${j<3?'<i>'+icon()+'</i>':''}`,`data-station="${n}" aria-pressed="${n===num}"`,'node'))}</div>
 <div class="outcome" aria-live="polite"><div class="caption"><span class="mono">p. ${belt?'16–18':pos}</span>${go(machineURL(pos),`<h3>${name}</h3><span class="link">${home[15]}</span>`)}</div>
 <div class="quick-parts n${list.length}">${join(list,p=>go(partURL(p.code),`<div class="shot">${cutout(p,'')}</div><div class="keytxt">${coded(p)}</div>`,'part'))}</div></div>`;
}
function filterBar(key,labels,active){
 return `<div class="filters">${join(labels,(s,i)=>action(s,`data-filter="${key}" data-id="${i-1}" aria-pressed="${i-1===active}"`,'filter'))}</div>`;
}
const notice=p=>({'14A':mach[17],'28':mach[19],'35':mach[21]})[p.code]||'';

function partPanel(p,isDirectory=false,includeMachine=false){
 const m=machineBy(p.pos),link=partURL(p.code),meta=go(machineURL(p.pos),m.name+' · p. '+p.pos,'meta');
 return `<article class="product" data-code="${p.code}">
 ${go(link,cutout(p,''),'shot',`aria-label="${p.name}"`)}
 <div class="info">${go(link,coded(p),'part-title')}
 ${isDirectory||includeMachine?meta:''}
 <span class="tag">${isDirectory?cats[m.category]:p.material||''}</span>
 ${!isDirectory&&notice(p)?'<p class="notice">'+notice(p)+'</p>':''}</div>
 <div class="product-actions">${go(link,isDirectory?prod[16]:mach[14],'view')}${addButton(p,isDirectory?prod[17]:mach[15])}</div></article>`;
}
const resultCount=n=>prod[11].replace('<N>',n);
const browseParts=(list,dir=false,m=false)=>join(list,p=>partPanel(p,dir,m));
const switchLink=(url,label,on)=>go(url,label,'tab',`aria-current="${on?'page':'false'}"`);
const fitNote=s=>s?`<div class="notice">${s}</div>`:'';
function machinePage(pos='06',category=-1){
 const byCat=category!==-1;
 const m=byCat?machines.find(x=>x.category===category):machineBy(pos);
 const index=m.category,list=byCat?parts.filter(x=>groupOf(x).category===index):atStation(pos);
 const options=byCat?cats.map((n,i)=>option(catURL(i),pad(i+1)+' · '+n)):machines.map(x=>option(machineURL(x.pos),'p. '+x.pos+' · '+x.name));
 const selected=byCat?catURL(index):machineURL(pos);
 const control=`<div class="switch row"><div class="tabs">${switchLink(machineURL(m.pos),mach[1],!byCat)}${switchLink(catURL(index),mach[2],byCat)}</div>${picker('switch-machine',mach[byCat?2:1],options,selected)}</div>`;
 const hero=byCat?`<div class="category-head">${eyebrow(home[16]+' · '+pad(index+1))}<h1>${cats[index]}</h1>
 <div class="station-list">${join(machines.filter(x=>x.category===index),x=>go(machineURL(x.pos),cutout(x,'')+`<span><span class="mono">p. ${x.pos}</span> ${x.name}</span>`))}</div></div>`:
 `<div class="machine-hero"><div>${eyebrow(mach[3].replace('<XX>',pos))}<h1>${m.name}</h1><p>${mach[6]}</p></div>
 <div class="machine-art blueprint">${cutout(m)}</div>
 <div class="meta-row"><span>${mach[8].replace('<Category>',go(catURL(index),cats[index]))}</span><span>${mach[9].replace('<Production Line>',lineNames(list[0]))}</span><span>${mach[10].replace('<N>',list.length)}</span></div></div>`;
 return `<div class="wrap">${control}${hero}
 <section class="station-parts"><h2>${byCat?mach[10].replace('<N>',list.length):mach[11]}</h2>
 <div class="product-grid ${byCat?'category-grid':'station-grid count-'+list.length}">${browseParts(list,false,byCat)}</div></section>
 <div class="row back-links">${go(prod[0],icon('prev')+mach[22],'link')}${go(pdf(0),mach[23]+icon('out'),'link')}</div></div>`;
}
function steps(text,start,count,draw=false){
 return `<div class="steps cols-${count}">${seq(count,i=>{
 const [num,label]=text[start+i*2].split(' / ');
 return `<div>${draw?diagram(i):''}<h3><span class="code">${num} /</span> ${label}</h3><p>${text[start+i*2+1]}</p></div>`;
 })}</div>`;
}
function partPage(code='03A'){
 const p=partBy(code),m=machineBy(p.pos),other=atStation(p.pos).filter(x=>x!==p);
 const crumb=[go('/','Home'),go(prod[0],nav[0]),go(dirURL('cat',m.category),cats[m.category]),go(machineURL(m.pos),m.name),code+' '+p.name];
 const name=`<div class="sheet-title">${eyebrow(spec[5].replace('<XX>',code))}<h1>${p.name}</h1><p>${spec[8].replace('<Equipment Name>',m.name)}</p></div>`;
 const rows=[go(catURL(m.category),cats[m.category]),go(machineURL(m.pos),spec[12].replace('<Equipment Name>',m.name).replace('<XX>',m.pos)),lineNames(p),
 spec[16].replace('<Material Family> · ',p.material?p.material+' · ':''),spec[18],spec[20]];
 const table=`<dl class="spec-table">${join(rows,(value,i)=>`<div><dt>${spec[9+i*2]}</dt><dd>${value}</dd></div>`)}</dl>`;
 return `<div class="wrap"><div class="crumb-row"><div class="crumb">${crumb.join(' <span>/</span> ')}</div>${picker('switch-part',spec[5].replace('<XX>',code),parts.map(x=>option(partURL(x.code),x.code+' · '+x.name)),partURL(code))}</div>
 <div class="sheet">${name}
 <div class="sheet-image"><div class="part-visual"><span class="mono">${spec[2].replace('06',m.pos)}</span>${cutout(p)}</div>
 ${go(machineURL(m.pos),cutout(m,'')+`<div><b>${spec[3].replace('<Equipment Name>',m.name)}</b><span>${spec[4]}</span></div>`,'fits')}</div>
 <div class="sheet-spec">${table}${fitNote(notice(p))}
 <div class="actions">${go(form[0],spec[21]+icon('out'),'btn primary',`data-order="${code}"`)}${addButton(p,spec[23],'btn plain')}</div></div></div></div>
 <section class="band pale"><div class="wrap"><h2>${spec[24]}</h2>${steps(spec,25,4)}</div></section>
 ${other.length?`<section class="band wrap related"><h2>${spec[33]}</h2><div class="product-grid">${browseParts(other)}</div></section>`:''}`;
}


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
 $('.directory').innerHTML=hits.length?browseParts(hits,true):go(form[0],prod[12],'empty');
 syncButtons();
 const u=new URL(location.href);
 for(const [k,v] of [['cat',cat+1],['line',line+1],['q',$('#product-search').value.trim()]]) v?u.searchParams.set(k,k==='q'?v:pad(v)):u.searchParams.delete(k);
 try{history.replaceState(null,'',u.href)}catch{}
}
const storageKey='crushura.fit-check.v1';
function loadCart(){
 try{
 const saved=JSON.parse(localStorage.getItem(storageKey)||'[]');
 return Array.isArray(saved)?Array.from(new Set(saved.filter(c=>partBy(c)))):[];
 }catch{return []}
}
let cart=loadCart(),autoText=[],autoModel='';
function syncButtons(){
 for(const n of all('.req span')) n.textContent=nav[6]+(cart.length?' ('+cart.length+')':'');
 for(const b of all('[data-add]')){
 const chosen=cart.includes(b.dataset.add);
 b.setAttribute('aria-pressed',String(chosen)); b.textContent=chosen?prod[18]:b.dataset.label;
 }
}
function renderCart(){
 syncButtons();
 if(!$('#cart'))return;
 const items=cart.map(partBy);
 $('#cart').innerHTML=items.length?join(items,p=>`<div class="cart-row">${go(partURL(p.code),cutout(p,'')+'<span>'+coded(p)+'</span>')}${action(icon('close'),`data-remove="${p.code}" aria-label="× ${p.code} ${p.name}"`,'ico-btn')}</div>`):'<p>'+form[5]+'</p>';
 const codeField=$('#codes'),model=$('#model');
 const custom=codeField.value.split('\n').filter(s=>s.trim()&&!autoText.includes(s.trim()));
 autoText=items.map(p=>p.code+' '+p.name);
 codeField.value=[...new Set([...autoText,...custom])].join('\n');
 codeField.rows=Math.min(6,Math.max(2,items.length+custom.length));
 if(!model.value||model.value===autoModel){
 autoModel=[...new Set(items.map(p=>machineBy(p.pos).name))].join(', ');
 model.value=autoModel;
 }
 fitFields();
 if(!$('#fallback').hidden)$('#rfq').dispatchEvent(new Event('input'));
}
function fitFields(){
 let model=$('#model');
 if(model.tagName==='INPUT'&&model.scrollWidth>model.clientWidth+1){
  const expanded=document.createElement('textarea');
  expanded.id=model.id;expanded.maxLength=model.maxLength;expanded.name=model.name;expanded.required=model.required;
  expanded.value=model.value;expanded.rows=1;
  model.replaceWith(expanded);model=expanded;
 }
 for(const field of [model,$('#codes')]){
  if(field.tagName!=='TEXTAREA')continue;
  field.style.height='';
  if(field.scrollHeight>field.clientHeight+1)field.style.height=(field.scrollHeight+2)+'px';
 }
}
function changeCart(code,remove=false){
 if(!partBy(code))return;
 if(remove)cart=cart.filter(c=>c!==code);
 else if(!cart.includes(code))cart.push(code);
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
 join(matches,p=>`<div class="hit">${go(partURL(p.code),cutout(p,'')+'<span>'+coded(p)+'</span>')}${addButton(p)}</div>`)||go(form[0],prod[12],'empty');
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
 select.closest('.pick').querySelector('span').textContent=home[7];
 }else if(el.id.startsWith('switch-'))location.assign(el.value);
});
if(page==='index'){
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
if(page==='machine'){
 const pos=pad(params.get('pos')||6),m=machineBy(pos)||machineBy('06');
 if(cat>=0||m.pos!=='06')$('link[rel=canonical]').href='https://crushura.com'+(cat>=0?catURL(cat):machineURL(m.pos));
 if(cat>=0||m.pos!=='06')$('main').innerHTML=machinePage(m.pos,cat);
 document.title=(cats[cat]||m.name)+' · Crushura';
}
if(page==='part'){
 const p=partBy((params.get('code')||'03A').toUpperCase())||partBy('03A');
 if(p.code!=='03A')$('link[rel=canonical]').href='https://crushura.com'+partURL(p.code);
 if(p.code!=='03A')$('main').innerHTML=partPage(p.code);
 document.title=p.code+' '+p.name+' · Crushura';
}
if(page==='applications'){
 const mark=()=>all('.line-tabs a').forEach(a=>a.setAttribute('aria-current',a.hash===(location.hash||'#line-1')?'page':'false'));
 addEventListener('hashchange',mark);mark();
}
if(page==='contact'){
 addEventListener('resize',fitFields);
 $('#rfq').addEventListener('input',e=>{if(e.target.matches('#model,#codes')&&e.target.tagName==='TEXTAREA')fitFields()});
 $('#add-part').onclick=()=>openSearch(false,true);
 const rfq=$('#rfq'),submit=$('[type=submit]',rfq),fallback=$('#fallback'),notice=$('#receipt');
 const copy=$('#copy-inquiry'),details=$('#details');
 function inquiryText(){
  return all('.field',rfq).map(label=>{
   const control=$('input,textarea,select',label);
   const key=label.firstChild.textContent.trim().replace(/ \*$/,'');
   return control.value.trim()?key+': '+control.value.trim():'';
  }).filter(Boolean).join('\n');
 }
 function updateDetails(){
  details.value=inquiryText();
  copy.setAttribute('aria-pressed','false');
 }
 rfq.addEventListener('input',()=>{ if(!fallback.hidden)updateDetails(); });
 copy.onclick=async()=>{
  updateDetails();
  let copied=false;
  try{await navigator.clipboard.writeText(details.value);copied=true;}
  catch{
   details.focus();details.select();
   try{copied=document.execCommand('copy');}catch{}
  }
  copy.setAttribute('aria-pressed',String(copied));
 };
 rfq.onsubmit=async e=>{
  e.preventDefault();
  if(submit.disabled)return;
  submit.disabled=true;
  rfq.setAttribute('aria-busy','true');
  fallback.hidden=true;
  const controller=new AbortController();
  const timer=setTimeout(()=>controller.abort(),20000);
  try{
   if(!/^https?:$/.test(location.protocol))throw new Error();
   const response=await fetch(rfq.action,{
    method:'POST',headers:{Accept:'application/json'},
    body:new URLSearchParams(new FormData(rfq)),
    mode:'same-origin',redirect:'error',cache:'no-store',signal:controller.signal
   });
   if(!response.ok||!(await response.json()).ok)throw new Error();
   notice.hidden=false;
   notice.focus();
  }catch{
   updateDetails();
   fallback.hidden=false;
   fallback.focus();
   submit.disabled=false;
  }finally{
   clearTimeout(timer);
   rfq.removeAttribute('aria-busy');
  }
 };
}
all('footer details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)for(const other of all('footer details'))if(other!==d)other.open=false}));
document.addEventListener('click',e=>{if(!e.target.closest('footer details'))for(const d of all('footer details'))d.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape')for(const d of all('footer details'))d.open=false});
renderCart();

})();
