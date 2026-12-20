Object.assign(noteNames,{"cedar": "cedr", "mandarin orange": "mandarynka", "white musk": "białe piżmo", "lily-of-the-valley": "konwalia", "agarwood (oud)": "oud", "black currant": "czarna porzeczka", "black pepper": "czarny pieprz", "citruses": "cytrusy", "green notes": "nuty zielone", "moss": "mech", "olibanum": "olibanum", "woodsy notes": "nuty drzewne", "spices": "przyprawy", "tangerine": "mandarynka", "virginia cedar": "cedr wirginijski", "fruity notes": "nuty owocowe", "orris": "irys", "cloves": "goździki", "bulgarian rose": "róża bułgarska", "orris root": "korzeń irysa", "cassis": "czarna porzeczka", "vanille": "wanilia", "damask rose": "róża damasceńska", "green apple": "zielone jabłko", "litchi": "liczi", "ylang ylang": "ylang-ylang", "passionfruit": "marakuja", "tonka": "fasola tonka", "madagascar vanilla": "wanilia madagaskarska", "narcissus": "narcyz", "agarwood": "oud", "cacao": "kakao", "green tea": "zielona herbata", "juniper berries": "jagody jałowca", "smoke": "dym", "amalfi lemon": "cytryna z Amalfi", "sweet notes": "nuty słodkie", "haitian vetiver": "wetyweria haitańska", "palisander rosewood": "palisander", "cypriol oil or nagarmotha": "cibora", "bourbon vanilla": "wanilia bourbon", "ambrette (musk mallow)": "ambrette", "ozonic notes": "nuty ozonowe", "oak": "dąb", "castoreum": "kastoreum", "red apple": "czerwone jabłko", "calabrian bergamot": "bergamotka kalabryjska", "peru balsam": "balsam peruwiański", "herbal notes": "nuty ziołowe", "water notes": "nuty wodne", "oak moss": "mech dębowy", "watery notes": "nuty wodne", "star anise": "anyż gwiaździsty", "red fruits": "czerwone owoce", "black tea": "czarna herbata", "licorice": "lukrecja", "whipped cream": "bita śmietana", "eucalyptus": "eukaliptus", "watermelon": "arbuz", "tolu balsam": "balsam tolutański", "fir": "jodła", "citron": "cedrat", "sicilian lemon": "cytryna sycylijska", "fruits": "owoce", "grass": "trawa", "african orange flower": "kwiat afrykańskiej pomarańczy", "atlas cedar": "cedr atlaski", "flowers": "kwiaty", "sea salt": "sól morska", "marine notes": "nuty morskie", "brazilian rosewood": "palisander brazylijski", "sweet orange": "słodka pomarańcza", "white amber": "biała ambra", "sea water": "woda morska", "pink grapefruit": "różowy grejpfrut", "fig leaf": "liść figowy", "mate": "mate", "balsam fir": "jodła balsamiczna", "dark chocolate": "gorzka czekolada", "cotton candy": "wata cukrowa", "tiare flower": "kwiat tiare", "seaweed": "wodorosty", "cocoa": "kakao", "precious woods": "szlachetne drewno", "bitter almond": "gorzki migdał", "bay leaf": "liść laurowy", "beeswax": "wosk pszczeli", "egyptian jasmine": "jaśmin egipski", "green mandarin": "zielona mandarynka", "may rose": "róża majowa", "iso e super": "Iso E Super", "pomelo": "pomelo", "vanilla absolute": "absolut wanilii", "cherry blossom": "kwiat wiśni", "solar notes": "nuty słoneczne", "white rose": "biała róża", "violet leaves": "liście fiołka", "coconut milk": "mleko kokosowe", "resin": "żywica", "wormwood": "piołun", "sandalowood": "drzewo sandałowe", "nectarine": "nektarynka", "lemon verbena": "werbena cytrynowa", "aquatic notes": "nuty wodne", "clementine": "klementynka", "whiskey": "whisky", "butter": "masło", "indonesian patchouli leaf": "liść paczuli indonezyjskiej", "animal notes": "nuty zwierzęce", "cannabis": "konopie", "peppermint": "mięta pieprzowa", "champaca": "magnolia champaka", "peach blossom": "kwiat brzoskwini", "australian sandalwood": "australijskie drzewo sandałowe", "white pepper": "biały pieprz", "vanilla orchid": "orchidea waniliowa", "guava": "gujawa", "tobacco leaf": "liść tytoniu", "earthy notes": "nuty ziemiste", "vanilla bean": "laska wanilii", "pine tree": "sosna", "italian lemon": "cytryna włoska", "rose de mai": "róża majowa", "mineral notes": "nuty mineralne", "grapes": "winogrona", "oriental notes": "nuty orientalne", "myrhh": "mirra", "white tea": "biała herbata", "cambodian oud": "oud kambodżański", "cucumber": "ogórek", "white peach": "biała brzoskwinia", "taif rose": "róża z Taif", "balsamic notes": "nuty balsamiczne", "dry wood": "suche drewno", "metallic notes": "nuty metaliczne", "rose petals": "płatki róży", "sandal": "drzewo sandałowe", "siam benzoin": "benzoes syjamski", "carrot seeds": "nasiona marchwi", "elemi resin": "żywica elemi", "ivy": "bluszcz", "gurjan balsam": "balsam gurjun", "sicilian bergamot": "bergamotka sycylijska", "lemongrass": "trawa cytrynowa"});
const accordPL=["cytrusowy", "świeżo-korzenny", "zielony", "słodki", "aromatyczny", "owocowy", "białokwiatowy", "miodowy", "żółte kwiaty", "drzewny", "pudrowy", "kwiatowy", "tuberoza", "waniliowy", "zwierzęcy", "świeży", "piżmowy", "aldehydowy", "ambrowy", "ciepło-korzenny", "ziemisty", "mszysty", "różany", "iglasty", "balsamiczny", "paczulowy", "irysowy", "fiołkowy", "anyżowy", "delikatnie korzenny", "skórzany", "tropikalny", "ziołowy", "orzechowy", "kawowy", "lawendowy", "migdałowy", "dymny", "kakaowy", "kwaśny", "mydlany", "tytoniowy", "cynamonowy", "morski", "wodny", "ozonowy", "szampan", "czekoladowy", "mleczny", "kokosowy", "rum", "wódka", "wiśniowy", "karmelowy", "kamforowy", "metaliczny", "mineralny", "glina", "piasek", "słony", "wosk pszczeli", "whisky", "gorzki", "terpenowy", "wytrawny", "oudowy", "cola", "alkohol", "konopie", "wino", "deserowy", "winyl", "klej", "taśma klejąca", "grill", "bekon", "piłka tenisowa", "mleczny", "gorący metal", "mokry tynk", "asfalt", "oleisty", "benzyna", "papier", "sake", "mięso", "plastik", "guma", "lakier", "korzenny", "gruszkowy", "leśny"];
// Fragrantica profile data, Le Decanteur (2026-09-20), adapted under CC BY-NC-SA 4.0.
const archiveFiles=new Map();
let archiveIndex;
const frRoot='https://www.fragrantica.pl/perfumy/';
const frPicture=id=>'https://fimgs.net/mdimg/perfume/375x500.'+id+'.jpg';
const frUrl=(slug,id)=>frRoot+slug+'-'+id+'.html';
const vImage='https://www.valentino-beauty.com/dw/image/v2/BDCR_PRD/on/demandware.static/-/Sites-valentino-master-catalog/default/dwfabf0353/images/pdp/MPL01907/new/BIR%20INTENSE%20UOMO%20100ml_3614273790826.webp?q=70&sfrm=jpg&sh=320&sm=cut&sw=320';
const vPage='https://www.valentino-beauty.com/en_GB/fragrances/men-s-fragrance/born-in-roma-uomo/born-in-roma-uomo-eau-de-parfum-intense/MPL01907.html';
const vRecord=[78740,'Valentino','Valentino Uomo Born In Roma Intense',2023];
const vData=['Valentino/Valentino-Uomo-Born-In-Roma-Intense','m',['Antoine Maisondieu','Guillaume Flavigny'],[35,13,4,9,1,20,10,3],['wanilia'],['lawenda'],['wetyweria'],[],4.5,11882,3.56,2.28,3.07,7497,5850,3212,6837,5213,6917];
const frInfo='<a target="_blank" rel="noopener noreferrer" href="https://www.kaggle.com/datasets/ledecanteur/fragrantica-perfumes">Fragrantica · Le Decanteur</a> · IX 2026 · <a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a>';
const frFold=s=>String(s).toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('ł','l').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const frKey=s=>frFold(s).replaceAll(' ','');
const frId=term=>Number(term.trim().match(/^https?:\/\/(?:www\.)?fragrantica\.(?:pl|com)\/(?:perfumy|perfume)\/[^?#]+-(\d+)\.html(?:[?#].*)?$/i)?.[1])||0;
function part(name){
 if(!archiveFiles.has(name)){
  const task=(async()=>{
   const r=await fetch('frag/'+name+'.dat',{signal:AbortSignal.timeout(18000)});
   if(!r.ok)throw Error('Nie udało się pobrać indeksu');
   const bytes=new Uint8Array(await r.arrayBuffer());
   return bytes[0]===31?new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).json():JSON.parse(new TextDecoder().decode(bytes));
  })().catch(e=>{archiveFiles.delete(name);throw e});
  archiveFiles.set(name,task);
 }
 return archiveFiles.get(name);
}
async function indexFr(){
 if(!archiveIndex)archiveIndex=(async()=>{
  const meta=await part('meta');
  const chunks=await Promise.all(meta.idx.map(a=>part(a[2])));
  const rows=chunks.flat();
  const brands=meta.brands.map(frKey);
  const names=rows.map(r=>frKey(r[2]));
  return {meta,rows,brands,names};
 })().catch(e=>{archiveIndex=null;throw e});
 return archiveIndex;
}
function compactName(brand,name){
 const trimmed=name.slice(brand.length).trim();
 return trimmed&&name.toLowerCase().startsWith(brand.toLowerCase()+' ')?trimmed:name;
}
async function frSearch(term,cap=40){
 const id=frId(term);
 if(id===78740||term.trim()==='3614273790826')return [vRecord];
 const fold=frFold(term).replace(/\b(ysl)\b/g,'yves saint laurent').replace(/\b(edp|edt|eau de parfum|eau de toilette|woda perfumowana|woda toaletowa|\d+\s*ml)\b/g,' ').trim();
 if(!id&&(!fold||/^https?:/i.test(term)))return [];
 const {meta,rows,brands,names}=await indexFr();
 const tokens=fold.split(/ +/),flat=tokens.join('');
 const ranks=[[],[],[],[]];
 for(let i=0;i<rows.length;i++){
  const [num,b,name,year]=rows[i];
  if(id){if(id===num)return [[num,meta.brands[b],name,year,i]];continue}
  const n=names[i],brand=brands[b],full=brand+n;
  const exact=flat===n||flat===full||flat===n+brand;
  const whole=full.includes(flat)||n.includes(flat);
  if(!whole&&!exact&&!tokens.every(t=>n.includes(t)||brand.includes(t)||t===String(year)))continue;
  const priority=exact?0:whole?1:2;
  if(ranks[priority].length<cap)ranks[priority].push([num,meta.brands[b],name,year,i]);
  if(ranks[0].length>=cap)break;
 }
 return ranks.flat().slice(0,cap);
}
const frFamilies=['Cytrusowe','Korzenne','Zielone','Słodkie','Aromatyczne','Owocowe','Białokwiatowe','Słodkie','Kwiatowe','Drzewne','Pudrowe','Kwiatowe','Białokwiatowe','Słodkie','Inne','Świeże','Piżmowe','Pudrowe','Ambrowe','Korzenne','Drzewne','Zielone','Kwiatowe','Drzewne','Ambrowe','Drzewne','Pudrowe','Pudrowe','Korzenne','Korzenne','Skórzane','Owocowe','Zielone','Słodkie','Słodkie','Aromatyczne','Słodkie','Drzewne','Słodkie','Cytrusowe','Świeże','Drzewne','Korzenne','Morskie','Morskie','Świeże'];
function asProfile(row,data){
 const [id,brand,title,year]=row;
 const [slug,gender,authors,accords,top,heart,base,flat,rating,votes,longevity,sillage,price,...times]=data;
 const pyramid=[top,heart,base];
 const notes=[...new Set([...pyramid.flat(),...flat])];
 const peak=Math.max(...times.slice(0,4));
 const seasons=['zima','wiosna','lato','jesień'].filter((s,i)=>peak&&times[i]>=peak*0.75).join(', ');
 const when=times[4]+times[5]===0?'':times[4]>1.2*times[5]?'dzień':times[5]>1.2*times[4]?'wieczór':'dzień i wieczór';
 const link=frUrl(slug,id);
 const info={frId:id,link,year:year||'',author:authors.join(', '),pyramid,seasons,when,rating,votes,longevity,sillage,price,accords:accords.map(a=>accordPL[a]),gender:({m:'dla mężczyzn',f:'dla kobiet',u:'unisex'})[gender]};
 const family=id===78740?'Ambrowe':frFamilies[accords[0]]||({65:'Oudowe',43:'Morskie',53:'Słodkie'})[accords[0]]||'Inne';
 const name=compactName(brand,title);
 return {brand,name,notes,family,info,origin:'Fragrantica',image:{source:'fr',url:frPicture(id),title,link},type:id===78740?'Eau de parfum':localFor({brand,name})?.type||''};
}
async function frLoad(row){
 if(row[0]===78740)return asProfile(vRecord,vData);
 const {meta}=await indexFr(),i=row[4];
 const [start,,file]=meta.rec.find(([a,b])=>i>=a&&i<b);
 const r=[...(await part(file))[i-start]];
 r[2]=r[2].map(n=>meta.perfumers[n]);
 for(let k=4;k<=7;k++)r[k]=translate(r[k].map(n=>meta.notes[n]));
 return asProfile(row,r);
}
async function frMatch(p){
 if(!p.brand||!p.name)return;
 if(frKey(p.brand)==='valentino'&&frKey(compactName(p.brand,p.name))==='uomoborninromaintense')return asProfile(vRecord,vData);
 const results=await frSearch(p.brand+' '+p.name,20);
 const exact=results.filter(([,b,n])=>frKey(b)===frKey(p.brand)&&frKey(compactName(b,n))===frKey(compactName(p.brand,p.name)));
 if(exact.length===1)return frLoad(exact[0]);
}
function frFields(info){
 const score=(n,max)=>n?Number(n).toLocaleString('pl',{maximumFractionDigits:2})+' / '+max:'';
 return [['Przeznaczenie',info.gender],['Pora dnia',info.when],['Akordy',Array.isArray(info.accords)?info.accords.join(', '):''],['Ocena',info.votes?score(info.rating,5)+' ('+Number(info.votes).toLocaleString('pl')+' głosów)':''],['Trwałość',score(info.longevity,5)],['Projekcja',score(info.sillage,4)],['Jakość do ceny',score(info.price,5)]];
}
function frSource(info){
 const url=https(info.link);
 if(!url.startsWith(frRoot))return '';
 return '<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">Karta i recenzje na Fragrantica.pl ↗</a><small class="frCredit">'+frInfo+'</small>';
}
async function selectFr(row,code,target){
 const signal=newSession();
 const previous=Array.from(target.childNodes);
 target.textContent='Wczytuję profil zapachu…';
 try{
  const p=await frLoad(row);
  if(!target.isConnected)return;
  target.replaceChildren(...previous);
  if(signal.aborted)return;
  edit({...p,...(code==='3614273790826'&&p.info.frId===78740?valentino():{}),code,wish:view===2},p.notes.length?'Profil z katalogu Fragrantiki. Sprawdź wersję przed zapisaniem.':'Profil bez nut. Uzupełnij nuty lub sprawdź kartę na Fragrantica.pl.');
 }catch{if(target.isConnected){target.replaceChildren(...previous);if(!signal.aborted)target.insertAdjacentHTML('afterbegin','<p role="alert">Nie można pobrać profilu. Sprawdź połączenie i spróbuj ponownie.</p>')}}
}
function frButtons(rows,target,code){
 target.innerHTML=rows.map(([id,b,n,y])=>'<button type="button" class="result"><span class="photo">'+imageHTML({url:frPicture(id)})+'</span><span>'+esc(compactName(b,n))+'<small>'+esc(b)+(y?' · '+y:'')+' · Fragrantica</small></span></button>').join('');
 target.querySelectorAll('button').forEach((btn,i)=>btn.onclick=()=>selectFr(rows[i],code,target));
}
let mainRequest=0,mainTimer;
function searchShelf(){
 const area=$('#archiveResults'),term=query.value.trim(),generation=++mainRequest;
 clearTimeout(mainTimer);area.hidden=true;area.innerHTML='';
 if(term.length<2)return;
 const ean=term.replace(/[\s-]/g,'');
 const barcode=/^\d{8,14}$/.test(ean);
 area.hidden=false;
 if(barcode&&ean!=='3614273790826'){
  area.innerHTML='<button class="link" id="tryBarcode">Sprawdź kod '+esc(ean)+' w bazach produktów →</button>';
  $('#tryBarcode').onclick=()=>{add(false,ean);lookup(ean)};return;
 }
 area.textContent='Przeszukuję katalog Fragrantiki…';
 mainTimer=setTimeout(async()=>{
  try{
   const rows=await frSearch(barcode?ean:term,60);
   if(generation!==mainRequest)return;
   if(!rows.length){area.innerHTML='Brak dopasowania w indeksie. <a target="_blank" rel="noopener noreferrer" href="https://www.fragrantica.pl/szukaj/">Szukaj na Fragrantica.pl ↗</a>';return}
   area.innerHTML='<div class="row"><b>Fragrantica</b><button class="link" id="allFr">Więcej wyników →</button></div><div class="frResults"></div><small class="frCredit">'+frInfo+'</small>';
   frButtons(rows.slice(0,4),$('.frResults'),barcode?ean:'');
   $('#allFr').hidden=rows.length<=4;
   $('#allFr').onclick=()=>{byName();$('#find').value=term;$('#find').oninput()};
  }catch{if(generation===mainRequest)area.textContent='Nie udało się wczytać indeksu Fragrantiki. Spróbuj ponownie.'}
 },220);
}
function nameSearch(input,code){
 const signal=newSession(),q=input.value.trim(),out=$('#matches');
 out.textContent='Szukam w katalogu Fragrantiki…';
 const numbers=q.replace(/[\s-]/g,'');
 setTimeout(async()=>{
  if(signal.aborted)return;
  if(/^\d{8,14}$/.test(numbers)&&valid(numbers)){
   add(false,numbers);lookup(numbers);return;
  }
  let rows=[];
  try{rows=await frSearch(q,100)}catch{}
  if(signal.aborted||!out.isConnected)return;
  if(rows.length){
   frButtons(rows,out,code);
   out.scrollTop=0;return;
  }
  const fallback=catalog.filter(p=>matches(p,q)).slice(0,30);
  out.innerHTML=fallback.map(p=>'<button class="result">'+photo(p)+'<span>'+esc(p.brand)+' · '+esc(p.name)+'</span></button>').join('')||'<p>Brak dopasowania. Spróbuj krótszej nazwy albo wybierz inne źródła.</p>';
  out.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>edit({...fallback[i],code,wish:view===2}));
 },200);
}

function valentino(){
 return {...asProfile(vRecord,vData),ml:'100',image:{source:'val',url:vImage,title:'Valentino Beauty · 100 ml'}};
}
query.addEventListener('keydown',e=>{
 if(e.key!=='Enter')return;
 const term=query.value.trim();
 if(/^[0-9 -]{8,}$/.test(term)){add(false,term);lookup(term);return}
 if(term.length>1){byName();$('#find').value=term;$('#find').oninput()}
});
