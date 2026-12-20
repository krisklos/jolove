// Public product APIs. No keys, tracking cookies or submission of personal notes.
const originOB='https://world.openbeautyfacts.org';
const originOP='https://world.openproductsfacts.org';
const fields='code,product_name,brands,quantity,image_front_url,image_url';
const apiMemo=new Map();
const sourceLabels={fr:'Fragrantica.pl',val:'Valentino Beauty',ob:'Open Beauty Facts',op:'Open Products Facts',guru:'ProductGuru',dk:'Datakick',sc:'Scento',custom:'Własny link'};
function https(url){
 if(typeof url!=='string'||url.length>2048)return '';
 try{const u=new URL(url);return u.protocol==='https:'&&!u.username&&!u.password&&u.hostname.includes('.')?u.href:''}catch{return ''}
}
async function request(url,signal){
 if(signal.aborted)return;
 if(apiMemo.has(url))return apiMemo.get(url);
 const ctrl=new AbortController(),cancel=()=>ctrl.abort();
 signal.addEventListener('abort',cancel,{once:true});
 const timeout=setTimeout(cancel,5700);
 try{
  const res=await fetch(url,{signal:ctrl.signal,credentials:'omit',referrerPolicy:'no-referrer'});
  if(!res.ok&&res.status!==404)return;
  const value=res.ok?await res.json():null;
  if(apiMemo.size>100)apiMemo.delete(apiMemo.keys().next().value);
  apiMemo.set(url,value);return value;
 }catch{return undefined}
 finally{clearTimeout(timeout);signal.removeEventListener('abort',cancel)}
}
function mlOf(value,title){
 const m=String(value||'').trim().match(/^(\d+(?:[.,]\d+)?)\s*(ml)?$/i)||title.match(/\b(\d+(?:[.,]\d+)?)\s*ml\b/i);
 return m?m[1].replace(',','.'):'';
}
function tidy(title,brand){
 let name=title.replace(/\b\d+(?:[.,]\d+)?\s*(?:ml|fl\.? oz)\b|\b(?:eau de (?:parfum|toilette|cologne)|edp|edt|vapo|spray|vaporisateur|rechargeable|woda perfumowana|woda toaletowa)\b/gi,' ').replace(/\s+/g,' ').trim();
 if(brand&&name.toLowerCase().startsWith(brand.toLowerCase()+' '))name=name.slice(brand.length).trim();
 if(norm(brand)==='yvessaintlaurent')name=name.replace(/^ysl\s+/i,'');
 name=name.replace(/[,\s]+(?:donna|pour femme spray|damen|for women|women's|for men|uomo)\s*[, ]*$/i,'');
 return name.replace(/^[\s·,:–—-]+|[\s·,:–—-]+$/g,'')||title;
}
function normalizedProduct(source,code,brand,title,volume,url){
 title=String(title||'').replace(/\s+/g,' ').trim().slice(0,200);
 brand=String(brand||'').split(',')[0].trim().slice(0,100);
 if(!title&&!url)return;
 const name=tidy(title,brand);
 return {source,code,brand,name,title,concentration:/\b(?:edt|eau de toilette)\b/i.test(title)?'EdT':/\b(?:edp|eau de parfum)\b/i.test(title)?'EdP':'',ml:mlOf(volume,title),url:https(url)};
}
function obData(p,source='ob'){
 if(!p)return;
 return normalizedProduct(source,p.code,p.brands,p.product_name,p.quantity,p.image_front_url||p.image_url);
}
function storedProduct(code){
 const a=BEAUTY[code];if(!a)return;
 return normalizedProduct('ob',code,a[0],a[1],a[2],a[3]?'https://images.openbeautyfacts.org/images/products/'+a[3]:'');
}
function sourceLink(source,code,link){
 const target={fr:https(link),val:vPage,ob:originOB+'/product/'+code,op:originOP+'/product/'+code,guru:'https://myproduct.guru/p/'+code,dk:'https://www.gtinsearch.org/items/'+code,sc:https(link),custom:https(link)}[source];
 return https(target)?'<a href="'+esc(https(target))+'" target="_blank" rel="noopener noreferrer">'+esc(sourceLabels[source])+'</a>':'';
}
function codeVariants(code){
 return [...new Set([code,code.length===12?'0'+code:code,code.length===14&&code[0]==='0'?code.slice(1):code])];
}
async function sourcesFor(code,signal){
 const ean=codeVariants(code).find(x=>x.length===13)||code;
 const url='/api/v2/product/'+ean+'.json?fields='+fields;
 const [ob,op,guru,dk]=await Promise.all([originOB+url,originOP+url,'https://myproduct.guru/lookup/'+ean+'.json','https://www.gtinsearch.org/api/items/'+ean].map(u=>request(u,signal)));
 const d=Array.isArray(dk)?dk[0]:dk;
 const data=[obData(ob?.product),obData(op?.product,'op'),
   normalizedProduct('guru',ean,guru?.brand,guru?.name||guru?.name_original),
   normalizedProduct('dk',ean,d?.brand_name,d?.name,d?.size,d?.images?.[0]?.url),
   ...codeVariants(code).map(storedProduct)].filter(Boolean);
 return data.filter((p,i)=>data.findIndex(x=>x.source===p.source&&x.code===p.code)===i);
}
function newSession(){
 abort?.abort();abort=new AbortController();return abort.signal;
}
function localFor(p){
 return catalog.find(c=>key(c)===key(p))||catalog.find(c=>key(c)===norm(p.name)&&(!p.brand||norm(p.brand)===norm(c.brand)));
}
const imageIndex=new Map();
function indexPhotos(){
 for(const code of Object.keys(BEAUTY)){
  const item=storedProduct(code);
  if(!item?.url||!item.brand||!item.name)continue;
  const id=key(item);
  if(!imageIndex.has(id))imageIndex.set(id,item);
 }
}
function imageFor(p){
 if(p.noPhoto)return;
 if(https(p.image?.url))return p.image;
 const exact=p.code&&storedProduct(p.code);
 if(exact?.url&&key(exact)===key(p))return exact;
 if(!p.code&&picture(p)<0)return imageIndex.get(key(p));
}
function imageHTML(img){
 const src=https(img?.url);
 return src?'<img class="webPhoto" src="'+esc(src)+'" loading="lazy" decoding="async" referrerpolicy="no-referrer" alt="">':'';
}
document.addEventListener('error',e=>{
 if(e.target.matches?.('img.webPhoto')){
  const option=e.target.closest('.choice');
  if(option)option.hidden=true;
  const preview=e.target.closest('#webPreview');
  if(preview&&$('#photoError'))$('#photoError').textContent='Nie można wyświetlić zdjęcia. Wybierz inne lub użyj własnego linku.';
  e.target.remove();
 }
},true);
async function searchPhotos(p,signal){
 if(!p.brand||!p.name||p.name.length<2)return [];
 const query=new URLSearchParams({search_terms:p.name,search_simple:'1',action:'process',json:'1',page_size:'24',fields});
 const result=await request(originOB+'/cgi/search.pl?'+query,signal);
 return (result?.products||[]).map(row=>obData(row)).filter(x=>x?.url&&x.name&&norm(x.name).includes(norm(p.name))&&
   (norm(x.brand)===norm(p.brand)||norm(x.title).includes(norm(p.brand)))).slice(0,6);
}
const translate=notes=>(Array.isArray(notes)?notes:[]).filter(n=>typeof n==='string').map(n=>noteNames[n.toLowerCase()]||n.toLowerCase());
async function scent(p,signal){
 if(!p.brand||!p.name)return;
 const data=await request('https://www.scento.com/api/perfume/v1/perfumes/'+encodeURIComponent(p.brand+' '+p.name),signal);
 const d=data?.detail;
 if(!d||norm(d.house)!==norm(p.brand)||norm(d.name)!==norm(p.name))return;
 const pyramid=['top','heart','base'].map(k=>translate(d.pyramid?.[k]));
 const notes=pyramid.flat().length?pyramid.flat():translate(d.notes);
 const seasons={spring:'wiosna',summer:'lato',autumn:'jesień',winter:'zima'};
 const info={link:https(data.scento_page?.url),year:d.year,author:Array.isArray(d.perfumer)?d.perfumer.join(', '):d.perfumer,
  seasons:(d.wears?.seasons||[]).map(s=>seasons[s]).filter(Boolean).join(', '),pyramid};
 return {notes,family:families[d.family]||'Inne',type:d.concentration||'',info};
}
function facts(info){
 if(!info||!Array.isArray(info.pyramid))return '';
 const list=[['Rok premiery',info.year],['Kompozycja',info.author],['Pora roku',info.seasons],
 ...['Głowa','Serce','Baza'].map((l,i)=>[l,Array.isArray(info.pyramid[i])?info.pyramid[i].join(', '):'']),...(info.frId?frFields(info):[])];
 return '<div class="facts">'+list.filter(x=>x[1]).map(([a,b])=>'<div><b>'+a+'</b><span>'+esc(b)+'</span></div>').join('')+(info.frId?frSource(info):sourceLink('sc','',info.link))+'</div>';
}
function linksFor(p){
 const img=imageFor(p),list=[...(Array.isArray(p.sources)?p.sources:[]).filter(s=>['ob','op','dk','guru'].includes(s)).map(s=>sourceLink(s,p.code)),img&&sourceLink(img.source,img.code,img.link||img.url)].filter(Boolean);
 return list.length?'<small class="credits">Dane i zdjęcia · '+[...new Set(list)].join(' · ')+'</small>':'';
}
function webResult(row,code){
 const profile=localFor(row);
 const same=!code||code===row.code;
 return {...(profile||{brand:row.brand,name:row.name}),code:code||row.code,ml:same?row.ml:'',image:row.url?row:undefined,sources:same?[row.source]:[]};
}
function choices(items,code,message){
 const choices=items.map(x=>({...webResult(x,code),origin:[x.concentration,sourceLabels[x.source]].filter(Boolean).join(' · ')}));
 byName(code,message,choices);
}
async function fromCode(code){
 const variants=codeVariants(code);
 const saved=state.items.find(p=>p.code&&variants.includes(p.code))||variants.map(x=>state.learned[x]).find(Boolean);
 if(saved)return edit({...saved,code},'Znam ten kod. Sprawdź zapisane dane i dostępne zdjęcia.');
 if(variants.includes('3614273790826'))return edit({...valentino(),code,wish:view===2},'Valentino · 100 ml · Eau de parfum');
 const rows=variants.map(x=>BARCODES[x]).find(Boolean);
 if(rows?.length>1)return byName(code,'Do tego kodu pasuje kilka produktów. Wybierz właściwy.',rows.map(x=>resolve(...x)));
 if(rows)return edit({...resolve(...rows[0]),code,wish:view===2},'Sprawdź wersję zapachu i zdjęcie przed zapisaniem.');
 const signal=newSession();
 $('#feedback').textContent='Szukam produktu i zdjęć w czterech bazach…';
 const items=await sourcesFor(code,signal);
 if(signal.aborted)return;
 const found=items.filter(x=>x.name);
 const distinct=found.filter((x,i)=>found.findIndex(y=>key(y)===key(x)&&(!x.concentration||!y.concentration||x.concentration===y.concentration))===i);
 if(distinct.length>1)return choices(distinct,code,'Źródła zwróciły różne nazwy. Wybierz produkt z opakowania.');
 if(found.length)return edit({...webResult(found[0],code),wish:view===2},'Sprawdź dane z sieci przed zapisaniem.');
 byName(code,'Nie znam tego kodu. Wpisz nazwę lub wklej link z Fragrantica.pl. Po zapisaniu rozpoznam kod w tej przeglądarce.');
}
function webForm(){
 return '<section class="online"><div class="webTop"><div id="webPreview"></div><div><b>Zdjęcie i dane z sieci</b><div role="status" id="webStatus"></div><button type="button" class="link" id="refreshWeb">Szukaj w sieci</button></div></div><div id="photoChoices"></div><div id="photoError" class="error"></div><div id="references"></div><details><summary>Inne zdjęcie lub własny link</summary><div id="externalLinks"></div><input class="fieldInput" type="text" inputmode="url" aria-label="Adres zdjęcia" id="imageLink" placeholder="https://…"><div class="row"><button id="useLink" type="button" class="link">Użyj zdjęcia</button><button type="button" id="clearPhoto" class="link">Bez zdjęcia z sieci</button></div></details><div id="profileFacts"></div></section>';
}
function enableWeb(p,form,read){
 const host=$('#photoChoices'),status=$('#webStatus'),preview=$('#webPreview'),error=$('#photoError');
 const field=name=>form.elements.namedItem(name);
 const seen=[];
 let meta={image:imageFor(p),info:p.info,sources:Array.isArray(p.sources)?p.sources:[],noPhoto:p.noPhoto,type:p.type||''};
 const buttons=()=>host.querySelectorAll('button');
 function paint(){
  const item={...read(),...meta};
  error.textContent='';
  preview.innerHTML=photo(item);
  $('#profileFacts').innerHTML=facts(meta.info);
  $('#references').innerHTML=meta.sources.includes(meta.image?.source)&&meta.image.code===p.code?'':linksFor({...item,sources:[]});
  host.classList.toggle('singleSelected',seen.length===1&&seen[0].url===meta.image?.url);
  buttons().forEach((btn,i)=>btn.setAttribute('aria-pressed',String(seen[i]?.url===meta.image?.url)));
 }
 function choose(img){
  meta.image=img;meta.noPhoto=!img;paint();
 }
 function offer(img,auto=false){
  if(!https(img?.url))return;
  if(!seen.some(x=>x.url===img.url)){
   seen.push(img);
   const button=document.createElement('button');button.type='button';button.className='choice';
   button.title=img.title||sourceLabels[img.source];button.setAttribute('aria-label','Wybierz zdjęcie · '+button.title);
   button.innerHTML=imageHTML(img);button.onclick=()=>choose(img);host.append(button);
  }
  if(auto&&!meta.image&&!meta.noPhoto)choose(img);
  else paint();
 }
 $('#clearPhoto').onclick=()=>choose(null);
 $('#useLink').onclick=()=>{
  const url=https($('#imageLink').value);
  if(!url){error.textContent='Wpisz bezpośredni adres zdjęcia zaczynający się od https://';return}
  const img={url,source:'custom',title:'Własne zdjęcie'};offer(img);choose(img);$('#imageLink').value='';
 };
 async function run(){
  const signal=newSession(),q=read(),match=localFor(q);
  if(!q.name||!q.brand){status.textContent='Podaj markę i nazwę.';paint();return}
  const phrase=encodeURIComponent(q.brand+' '+q.name+' perfumy');
  $('#externalLinks').innerHTML='<a href="https://www.google.com/search?tbm=isch&amp;q='+phrase+'" target="_blank" rel="noopener noreferrer">Wyszukaj zdjęcia ↗</a>';
  status.textContent='Szukam zdjęć i nut…';
  let found=false;
  const startNotes=field('notes').value;
  function applyNotes(notes,family){
   if(notes?.length&&!field('notes').value.trim()&&!startNotes){
    field('notes').value=notes.join(', ');
    if(field('family').value==='Inne')field('family').value=family||'Inne';
    form.oninput();
   }
  }
  if(match){applyNotes(match.notes,match.family);meta.type=match.type;found=true}
  const byBarcode=async()=>{
   if(!q.code)return;
   const items=await sourcesFor(q.code,signal);
   if(signal.aborted)return;
   meta.sources=[...new Set(items.map(x=>x.source))];
   for(const item of items){
    const same=key(item)===key(q);
    if(item.ml&&!field('ml').value&&same)field('ml').value=item.ml;
    offer(item,same);
   }
   if(items.length)found=true;
   const labels=items.filter(x=>x.title).map(x=>'<div>'+sourceLink(x.source,q.code)+' · '+esc(x.title)+'</div>');
   $('#providerResults').innerHTML=labels.join('');
   paint();
  };
  const byArchive=async()=>{
   if(meta.info?.frId){found=true;return}
   const r=await frMatch(q);
   if(signal.aborted||!r)return;
   found=true;meta.info=r.info;offer(r.image,true);
   applyNotes(r.notes,r.family);paint();
  };
  const byProfile=async()=>{
   if(meta.info?.frId&&q.notes?.length)return;
   const result=await scent(q,signal);
   if(signal.aborted||!result)return;
   if(!meta.info?.frId)meta.info=result.info;meta.type=meta.type||result.type;found=true;
   applyNotes(result.notes,result.family);paint();
  };
  const byPhoto=async()=>{
   const items=await searchPhotos(q,signal);
   if(signal.aborted)return;
   items.forEach(item=>offer(item,!q.code&&key(q)===key(item)));
  };
  await Promise.allSettled([byBarcode(),byArchive(),byProfile(),byPhoto()]);
  if(signal.aborted)return;
  status.textContent=seen.length&&(!meta.image||seen.length>1)?'Wybierz zdjęcie poniżej.':seen.length?'Sprawdź zdjęcie produktu.':found?'Brak zdjęcia. Możesz dodać link.':'Brak wyników. Uzupełnij dane ręcznie.';
  paint();
 }
 $('#references').insertAdjacentHTML('afterend','<div id="providerResults"></div>');
 offer(meta.image);paint();
 if(p.info?.frId===78740)offer({url:vImage,source:'val',title:'Valentino Beauty · 100 ml'});
 if(p.info?.frId&&Number.isInteger(p.info.frId))offer({url:frPicture(p.info.frId),link:p.info.link,source:'fr',title:'Fragrantica.pl'});
 if(p.code){
  const cached=codeVariants(p.code).map(storedProduct).find(Boolean);
  if(cached){
   offer(cached,key(cached)===key(p));
   if(cached.ml&&key(cached)===key(p)&&!field('ml').value)field('ml').value=cached.ml;
  }
 }
 for(const name of ['brand','name'])field(name).addEventListener('input',()=>{
  abort?.abort();seen.length=0;host.replaceChildren();
  meta={sources:[],type:''};$('#providerResults').innerHTML='';$('#externalLinks').innerHTML='';
  status.textContent='Wyszukaj dane po zmianie nazwy.';paint();
 });
 $('#refreshWeb').onclick=run;
 if(p.name&&p.brand)run();
 else status.textContent='Podaj markę i nazwę.';
 return ()=>({...meta,image:meta.image?{source:meta.image.source,code:meta.image.code,url:meta.image.url,link:meta.image.link,title:meta.image.title}:undefined});
}
async function moreProducts(input,code){
 const signal=newSession(),term=input.value.trim(),out=$('#matches');
 if(term.length<2){out.textContent='Wpisz przynajmniej dwa znaki.';return}
 out.textContent='Szukam w Scento i Open Beauty Facts…';
 const q=new URLSearchParams({search_terms:term,search_simple:'1',action:'process',json:'1',page_size:'15',fields});
 const [s,b]=await Promise.all([request('https://www.scento.com/api/perfume/v1/search?kind=perfume&q='+encodeURIComponent(term),signal),request(originOB+'/cgi/search.pl?'+q,signal)]);
 if(signal.aborted)return;
 const results=[...(b?.products||[]).map(row=>obData(row)).filter(x=>x?.name).map(x=>({...webResult(x,code),origin:'Open Beauty Facts'})),
 ...(s?.detail?.matches||[]).filter(x=>x.kind==='perfume'&&x.house&&x.name).map(x=>({...resolve(x.house,x.name),origin:'Scento',code}))];
 if(!results.length){out.textContent='Brak wyników z sieci. Spróbuj krótszej nazwy lub wpisz dane ręcznie.';return}
 out.innerHTML=results.map(p=>'<button class="result">'+photo(p)+'<span>'+esc([p.brand,p.name].filter(Boolean).join(' · '))+'<small>'+esc(p.origin)+(p.ml?' · '+esc(p.ml)+' ml':'')+'</small></span></button>').join('');
 out.querySelectorAll('button').forEach((el,i)=>el.onclick=()=>edit({...results[i],wish:view===2}));
}
function detailOnline(p){
 const node=$('#onlineDetail');
 node.innerHTML=facts(p.info)+linksFor(p);
 const signal=newSession();
 if(!p.noPhoto&&!imageFor(p)&&!p.code){
  const show=img=>{
   if(!img||signal.aborted||!$('.detail .photo'))return;
   $('.detail .photo').insertAdjacentHTML('beforeend',imageHTML(img));
   $('.detail').insertAdjacentHTML('afterend','<small class="credits">Zdjęcie · '+sourceLink(img.source,img.code)+'</small>');
  };
  if(imageIndex.has(key(p)))show(imageIndex.get(key(p)));
  else searchPhotos(p,signal).then(rows=>show(rows.find(x=>key(x)===key(p)))).catch(()=>{});
 }
 if(p.info?.frId)return;
 frMatch(p).then(r=>{
  if(!r||signal.aborted)return;
  node.innerHTML=facts(r.info)+linksFor(p);
  if(!p.noPhoto&&!imageFor(p)&&!$('.detail .webPhoto'))$('.detail .photo').insertAdjacentHTML('beforeend',imageHTML(r.image));
 }).catch(()=>{});
 if(!p.info)scent(p,signal).then(r=>{if(r&&!signal.aborted&&!node.querySelector('.frCredit'))node.innerHTML=facts(r.info)+linksFor(p)}).catch(()=>{});
}
indexPhotos();
