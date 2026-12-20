'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const svg={
 heart:'<path d="M12 21 3.7 12.6C-2 6.3 6 .1 11 5.3l1 1 1-1C18 .1 26 6.3 20.3 12.6Z"/>',
 bottle:'<rect x="4" y="8" width="16" height="14" rx="4"/><path d="M9 8V5h6v3M8 2h8v3H8zM8 13h8v5H8z"/>',
 bookmark:'<path d="M5 21V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v17l-7-5Z"/>',
 compass:'<circle cx="12" cy="12" r="10"/><path d="m16.5 7.5-2.7 6.3-6.3 2.7 2.7-6.3Z"/>',
 stars:'<path d="M10 3c1 7 2 8 9 9-7 1-8 2-9 10-1-8-2-9-9-10 7-1 8-2 9-9ZM19 1v6m-3-3h6M20 17v4m-2-2h4"/>',
 plus:'<path d="M12 4v16M4 12h16"/>',down:'<path d="m6 9 6 6 6-6"/>',
 barcode:'<path d="M2 8V4h4m12 0h4v4M2 16v4h4m12 0h4v-4M6 8v8m3-8v8m3-8v8m2-8v8m4-8v8"/>',
 search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
 sliders:'<path d="M3 7h3m5 0h10M3 17h10m5 0h3"/><circle cx="8.5" cy="7" r="2.5"/><circle cx="15.5" cy="17" r="2.5"/>',
 sort:'<path d="M7 3v18m-4-4 4 4 4-4M17 21V3m-4 4 4-4 4 4"/>',
 x:'<path d="m6 6 12 12M6 18 18 6"/>'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+svg[k]+'</svg>';
$$('[data-i]').forEach(i=>i.innerHTML=icon(i.dataset.i));
const esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const norm=x=>String(x).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ł','l').replace(/[^a-z0-9]/g,'');
const key=x=>norm(x.brand+' '+x.name);
const pics=['Chance Eau Tendre','Libre','Delina',"Bal d'Afrique",'La Vie Est Belle','Miss Dior','Coco Mademoiselle','Sì'];
const catalog=PERFUMES.map(([brand,name,family,notes,type])=>({brand,name,family,notes,type}));
const examples=pics.map(name=>catalog.find(p=>p.name===name));
const dbKey='jolove.collection.v1';
const modal=$('#modal'),query=$('#query'),order=$('#order');
let state={items:examples.map((p,i)=>({...p,id:'sample'+i,sample:true,loved:[0,2,5].includes(i)})),learned:{}};
let offline=false;
try{state=JSON.parse(localStorage.getItem(dbKey))||state}catch{offline=true}
let view=0,limit=24,filter={},shown=[],timer,camera,abort;
function toast(message){
 clearTimeout(timer);$('#toast').textContent=message;$('#toast').className='show';
 timer=setTimeout(()=>$('#toast').className='',3500);
}
function save(message){
 try{localStorage.setItem(dbKey,JSON.stringify(state));offline=false}catch{offline=true}
 render();toast(offline?'Nie udało się zapisać danych. Pobierz kopię kolekcji.':message);
}
function stop(){
 camera?.stop();camera=null;
 $('video')?.srcObject?.getTracks().forEach(t=>t.stop());
 $('video')?.remove();
 abort?.abort();
}
function close(){stop();modal.close()}
modal.oncancel=stop;
modal.onclick=e=>{if(e.target===modal&&e.clientX!==0){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}};
function openPanel(title,body){
 stop();
 modal.innerHTML='<button class="close" aria-label="Zamknij">'+icon('x')+'</button><h2 id="modalTitle">'+esc(title)+'</h2>'+body;
 $('.close').onclick=close;
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
}
const join=xs=>new Intl.ListFormat('pl').format(xs);
const impressions={
 Aromatyczne:'Ziołowe akcenty nadają kompozycji wyrazistą świeżość.',Świeże:'Zapach ma lekki i świeży charakter.',
 'Kwiatowo-owocowe':'Soczyste owoce przełamują delikatną słodycz kwiatów.',
 Kwiatowe:'Kwiatowy bukiet nadaje kompozycji miękkość.',Białokwiatowe:'Białe kwiaty nadają zapachowi kremowy, lekko słodki charakter.',
 Drzewne:'W tle wyczujesz suche, ciepłe drewno.',Słodkie:'Otulająca słodycz przywodzi na myśl deser.',
 Pudrowe:'Zapach ma miękkie, pudrowe wykończenie.',Ambrowe:'Balsamiczne ciepło ambry otula skórę.',
 Cytrusowe:'Kompozycja kojarzy się ze świeżo obraną skórką cytrusów.',Zielone:'W zapachu czuć świeżość roztartych liści.',
 Owocowe:'Całość ma soczysty, owocowy charakter.',Szyprowe:'Świeże akcenty kontrastują z głębokim, ziemistym tłem.',
 Piżmowe:'Piżmo daje wrażenie miękkości i ciepła skóry.',Korzenne:'Przyprawy dodają całości wyrazistego, korzennego ciepła.',
 Skórzane:'W tle czuć akord wyprawionej skóry.',Morskie:'Zapach przypomina słone, nadmorskie powietrze.',Oudowe:'Głębię kompozycji nadaje intensywny, żywiczny oud.'
};
const stories=[
 'Grejpfrut i pigwa pachną jak pierwszy kęs chrupiącego owocu. Z czasem soczystą kwaskowość łagodzi jaśmin, a na skórze zostaje miękkie białe piżmo.',
 'Chłodna lawenda kontrastuje ze słonecznym kwiatem pomarańczy. Spod białych kwiatów stopniowo wyłania się ciepła, kremowa wanilia.',
 'Kwaśny rabarbar i soczyste liczi podkreślają świeżość róży. Odrobina gałki muszkatołowej dodaje jej pikanterii, a piżmo zmiękcza całość.',
 'Bergamotka rozświetla zieloną gorycz aksamitki. W sercu pojawia się pudrowy fiołek, a w tle zostają cedr i ziemista wetyweria.',
 'Gruszka z czarną porzeczką otwierają drogę pudrowemu irysowi. Pralina i wanilia wnoszą deserową słodycz, którą równoważy paczula.',
 'Świeża konwalia i piwonia splatają się z różą. Irys nadaje bukietowi pudrową miękkość, a drzewo sandałowe zostawia kremowy ślad.',
 'Na początku czuć skórkę pomarańczy. Kiedy cytrusy cichną, pojawiają się róża i jaśmin na wytrawnym tle paczuli i wetywerii.',
 'Czarna porzeczka wnosi cierpką słodycz, którą rozjaśniają frezja i róża. Wanilia otula ciemniejszą, ziemistą paczulę.'
];
const picture=p=>examples.findIndex(x=>key(x)===key(p));
function describe(p){
 const i=picture(p);
 if(i>=0&&examples[i].notes.join()===p.notes.join()&&examples[i].family===p.family)return stories[i];
 const n=p.notes;
 if(p.info?.frId===78740&&n.join()==='wanilia,lawenda,wetyweria')return 'Najpierw czuć ciepłą, kremową wanilię. W sercu zapachu lawenda przełamuje jej słodycz chłodnym, ziołowym akcentem. Na skórze zostaje sucha, lekko ziemista wetyweria.';
 if(!n.length)return '';
 const lead=n.length===1?'Główną nutą zapachu jest '+n[0]+'.':'W kompozycji spotykają się '+join(n.slice(0,3))+'.';
 return [lead,n.length>3?'Całość dopełnia'+(n.length>4?'ją':'')+' '+join(n.slice(3,6))+'.':'',impressions[p.family]].filter(Boolean).join(' ');
}
function photo(p){
 const i=picture(p),hue=(p.name.length*59+p.brand.length*33)%360;
 return '<span class="photo" aria-hidden="true">'+(i>=0?'<span class="pic" style="background-position:'+((i%4)*100/3)+'% '+(i<4?0:100)+'%"></span>':'<span class="pic" style="background:linear-gradient(130deg,hsl('+hue+',42%,94%),hsl('+hue+',36%,81%))"></span><span class="mono">'+esc(p.brand.slice(0,1))+esc(p.name.slice(0,1))+'</span>')+imageHTML(imageFor(p))+'</span>';
}
function current(){
 if(view===3)return catalog;
 return state.items.filter(p=>view===1?p.loved:view===2?p.wish:!p.wish);
}
function matches(p,q){return q.split(/\s+/).every(t=>norm([p.brand,p.name,p.family,...p.notes,p.code||''].join(' ')).includes(norm(t)))}
function switchView(v){
 view=v;filter={};limit=24;query.value='';order.selectedIndex=v===3?2:0;render();
}
function count(n,forms){return '<span><b>'+n+'</b> '+forms[new Intl.PluralRules('pl').select(n)]+'</span>'}
function render(){
 const list=current(),owned=state.items.filter(p=>!p.wish),fav=state.items.filter(p=>p.loved);
 $$('nav button').forEach((el,i)=>{el.classList.toggle('on',view===i);el.setAttribute('aria-pressed',String(i===view))});
 $('h1').textContent=['Moja kolekcja','Ulubione','Lista życzeń','Odkrywaj'][view];
 $('#stats').innerHTML=count(list.length,{one:'zapach',few:'zapachy',many:'zapachów'})+count(new Set(list.map(p=>p.brand)).size,{one:'marka',few:'marki',many:'marek'})+(view===0?count(fav.length,{one:'ulubiony',few:'ulubione',many:'ulubionych'}):'');
 $('#add').innerHTML=icon('plus')+(view===2?'Dodaj do listy':'Dodaj perfumy');
 shown=list.filter(p=>matches(p,query.value)&&Object.entries(filter).every(([k,v])=>p[k]===v));
 if(order.selectedIndex===1)shown.reverse();
 if(order.selectedIndex>1){let field=order.selectedIndex===2?'name':'brand';shown.sort((a,b)=>a[field].localeCompare(b[field],'pl'))}
 $('#sortText').textContent=order.value;
 $('#heading').innerHTML=query.value?'Wyniki wyszukiwania':(['Wszystkie zapachy','Ulubione zapachy','Wymarzone zapachy','Katalog perfum'][view])+' <small>'+shown.length+'</small>';
 $('#active').innerHTML=Object.entries(filter).map(([k,v])=>'<button class="chip" data-clear="'+k+'">'+esc(v)+icon('x')+'</button>').join('');
 $('#filters span').textContent=Object.keys(filter).length||'';
 $('#grid').innerHTML=shown.slice(0,limit).map((p,i)=>{
 const liked=view===3?fav.some(f=>key(f)===key(p)):p.loved;
 return '<article><button class="card" data-detail="'+i+'">'+photo(p)+'<span class="brand">'+esc(p.brand)+'</span><strong>'+esc(p.name)+'</strong><small>'+esc(p.family)+(p.ml?' · '+esc(p.ml)+' ml':'')+'</small></button><button class="heart '+(liked?'loved':'')+'" data-like="'+i+'" aria-pressed="'+!!liked+'" aria-label="'+(liked?'Usuń z ulubionych':'Dodaj do ulubionych')+' — '+esc(p.name)+'">'+icon('heart')+'</button></article>'
 }).join('');
 const filtered=query.value||Object.keys(filter).length;
 if(!shown.length)$('#grid').innerHTML='<div class="empty"><h3>'+(filtered?'Brak wyników w tej sekcji':['Czas na pierwszy flakon','Tu znajdziesz zapachy oznaczone sercem','Co chcesz wypróbować?'][view])+'</h3><button class="btn" style="margin-top:20px" id="start">'+(filtered?'Wyczyść wyszukiwanie':view===1?'Zobacz kolekcję':'Dodaj perfumy')+'</button></div>';
 $('#onlineSearch').hidden=query.value.trim().length<2||/^https?:|^[0-9 -]{8,}$/i.test(query.value.trim());
 searchShelf();
 $('#more').hidden=shown.length<=limit;
 $('#examples').hidden=view!==0||!owned.some(p=>p.sample);
}
$$('[data-view]').forEach(b=>b.onclick=()=>switchView(+b.dataset.view));
$('#onlineSearch').onclick=()=>{
 const term=query.value.trim();
 if(/^([0-9 -]{8,})$/.test(term)){add(false,term);lookup(term);return}
 byName();$('#find').value=term;moreProducts($('#find'),'');
};
query.oninput=order.onchange=()=>{limit=24;render()};
$('#more').onclick=()=>{limit+=24;render()};
$('#active').onclick=e=>{const b=e.target.closest('button');if(b){delete filter[b.dataset.clear];render()}};
const options=(a,v)=>a.map(x=>'<option '+(x===v?'selected':'')+'>'+esc(x)+'</option>').join('');
$('#filters').onclick=()=>{
 openPanel('Filtry','<form id="filterForm">'+Object.entries({family:'Rodzina zapachowa',brand:'Marka'}).map(([k,label])=>'<label class="field">'+label+'<select name="'+k+'"><option value="">Wszystkie</option>'+options([...new Set(current().map(p=>p[k]))].sort((a,b)=>a.localeCompare(b,'pl')),filter[k])+'</select></label>').join('')+'<button class="btn primary wide">Pokaż wyniki</button><button class="btn wide" type="button" id="reset">Wyczyść filtry</button></form>');
 $('#filterForm').onsubmit=e=>{e.preventDefault();filter=Object.fromEntries([...new FormData(e.target)].filter(([,v])=>v));close();render()};
 $('#reset').onclick=()=>{filter={};close();render()};
};
const uid=()=>crypto.randomUUID();
$('#grid').onclick=e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='start')return query.value||Object.keys(filter).length?switchView(view):view===1?switchView(0):add();
 if(b.dataset.detail!=null)return detail(shown[+b.dataset.detail]);
 let p=shown[+b.dataset.like];
 if(view===3){
 const match=state.items.find(x=>key(x)===key(p)&&x.loved)||state.items.find(x=>key(x)===key(p));
 if(!match){edit({...p,wish:true,loved:true});return}
 p=match;
 }
 p.loved=!p.loved;save(p.loved?'Dodano do ulubionych':'Usunięto z ulubionych');
};
function confirmAction(title,text,go){
 openPanel(title,'<p>'+esc(text)+'</p><button class="btn primary wide" id="yes">Usuń</button><button class="btn wide" id="no">Anuluj</button>');
 $('#yes').onclick=()=>{close();go()};$('#no').onclick=close;
}
function clearSamples(){
 confirmAction('Usunąć przykłady?','Twoje własne wpisy zostaną w kolekcji.',()=>{state.items=state.items.filter(x=>!x.sample);save('Usunięto przykłady')});
}
$('#examples button').onclick=clearSamples;
let previous;
function day(){
 const pool=state.items.filter(p=>!p.wish),real=pool.filter(x=>!x.sample);
 const choices=(real.length?real:pool);
 if(!choices.length)return add();
 const other=choices.filter(x=>x!==previous);
 const list=other.length?other:choices;
 previous=list[Math.floor(Math.random()*list.length)];
 detail(previous,true,choices.length>1);
}
$('#today').onclick=day;
function detail(p,daily=false,again=false){
 openPanel(daily?'Zapach dnia':p.sample?'Przykładowy zapach':'O zapachu',
 '<div class="detail">'+photo(p)+'<div><span class="brand">'+esc(p.brand)+'</span><h2>'+esc(p.name)+'</h2><small>'+esc([p.type,p.ml?p.ml+' ml':'',p.family].filter(Boolean).join(' · '))+'</small></div></div>'+
 '<p>'+esc(describe(p))+'</p>'+p.notes.map(n=>'<span class="chip">'+esc(n)+'</span>').join('')+
 '<div id="onlineDetail"></div>'+
 (p.memo?'<p class="preview">'+esc(p.memo)+'</p>':'')+(p.code?'<p class="muted">Kod produktu · '+esc(p.code)+'</p>':'')+
 '<button class="btn primary wide" id="change">'+(!p.id||p.sample?'Dodaj do kolekcji':p.wish?'Mam już ten zapach':'Edytuj wpis')+'</button>'+
 (again?'<button class="btn wide" id="again">Losuj ponownie</button>':'')+
 (p.id?'<button class="btn wide" id="remove">Usuń wpis</button>':'')+
 (!p.id||p.sample||p.wish?'<button id="wish" class="btn wide">'+(p.wish?'Edytuj wpis':'Dodaj do listy życzeń')+'</button>':''));
 detailOnline(p);
 $('#change').onclick=()=>edit({...p,wish:false});
 if($('#wish'))$('#wish').onclick=()=>edit({...p,wish:true});
 if(again)$('#again').onclick=day;
 if(p.id)$('#remove').onclick=()=>confirmAction('Usunąć wpis?',p.brand+' · '+p.name,()=>{state.items=state.items.filter(x=>x.id!==p.id);save('Usunięto wpis')});
}
function edit(p={},notice=''){
 const values=[...Object.keys(impressions).sort((a,b)=>a.localeCompare(b,'pl')),'Inne'];
 openPanel(p.id&&!p.sample?'Edytuj wpis':'Dodaj perfumy',
 '<form id="entry">'+(notice?'<p class="muted">'+esc(notice)+'</p>':'')+
 (p.code?'<p class="muted">'+icon('barcode')+' '+esc(p.code)+' · <button type="button" class="link" id="correct">Zmień zapach</button></p>':'')+
 '<div class="row"><label class="field">Marka<input name="brand" maxlength="100" required value="'+esc(p.brand)+'"></label><label class="field">Nazwa<input name="name" maxlength="160" required value="'+esc(p.name)+'"></label></div>'+
 webForm()+
 '<label class="field">Nuty zapachowe (oddziel przecinkami)<textarea name="notes" placeholder="np. róża, wanilia, cedr" required maxlength="600">'+esc(p.notes?.join(', '))+'</textarea></label>'+
 '<label class="field">Rodzina zapachowa<select name="family">'+options(values,p.family||'Inne')+'</select></label>'+
 '<div class="preview" id="description" aria-live="polite"></div>'+
 '<div class="row"><label class="field">Zapisz w<select name="target"><option value="own">Moja kolekcja</option><option value="wish" '+(p.wish?'selected':'')+'>Lista życzeń</option></select></label><label class="field">Pojemność w ml<input name="ml" type="number" step="0.1" min="0.1" max="9999" placeholder="Opcjonalnie" value="'+esc(p.ml)+'"></label></div>'+
 '<label class="field">Moje wspomnienia<textarea maxlength="1500" name="memo" placeholder="Z czym kojarzy Ci się ten zapach?">'+esc(p.memo)+'</textarea></label>'+
 '<label><input name="loved" type="checkbox" '+(p.loved?'checked':'')+'> Dodaj do ulubionych</label><p class="error" role="alert"></p>'+
 '<button class="btn primary wide">Zapisz zapach</button></form>');
 if(p.code)$('#correct').onclick=()=>byName(p.code);
 const form=$('#entry');
 function read(){
 const data=Object.fromEntries(new FormData(form));
 return {...p,brand:data.brand.trim(),name:data.name.trim(),family:data.family,notes:data.notes.split(/[,;\n]+/).map(x=>x.trim()).filter(Boolean),loved:!!data.loved,wish:data.target==='wish',ml:data.ml,memo:data.memo.trim(),sample:false};
 }
 form.oninput=()=>$('#description').textContent=describe(read())||'Wpisz nuty, aby utworzyć opis zapachu.';
 form.oninput();
 const metadata=enableWeb(p,form,read);
 form.onsubmit=e=>{
 e.preventDefault();const x={...read(),...metadata()};
 if(!x.name||!x.brand||!x.notes.length){$('.error').textContent='Uzupełnij markę, nazwę i przynajmniej jedną nutę.';return}
 const found=state.items.find(i=>i.sample&&key(i)===key(x));
 x.id=x.id||found?.id||uid();
 if(x.code)state.learned[x.code]={ml:x.ml,brand:x.brand,name:x.name,family:x.family,notes:x.notes,type:x.type||'',...metadata()};
 state.items=[x,...state.items.filter(i=>i.id!==x.id)];
 close();switchView(x.wish?2:0);save(x.wish?'Zapisano na liście życzeń':'Zapisano w kolekcji');
 };
}
function byName(code='',notice='',suggestions=[]){
 openPanel('Wybierz zapach','<p class="muted">'+esc(notice||'Wpisz nazwę lub wklej link do perfum z Fragrantica.pl.')+'</p>'+
 (code?'<p>'+icon('barcode')+' '+esc(code)+'</p>':'')+
 '<input type="search" class="fieldInput" id="find" placeholder="Marka, nazwa lub link z Fragrantica.pl" aria-label="Marka lub nazwa"><div id="matches"></div><div class="frCredit">'+frInfo+'</div><button id="searchInternet" class="btn wide">Sprawdź też inne źródła</button><button id="manual" class="btn wide">Wpisz ręcznie</button><button id="back" class="btn wide">Wróć do kodu</button>');
 const input=$('#find');
 $('#searchInternet').onclick=()=>moreProducts(input,code);
 input.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();if(input.value.trim())nameSearch(input,code)}};
 input.onfocus=()=>{if(input.value.length===0)indexFr().catch(()=>{})};
 input.oninput=()=>{
 abort?.abort();
 if(input.value.trim())return nameSearch(input,code);
 let results=suggestions.length?suggestions:examples;
 $('#matches').innerHTML=results.map((p,i)=>'<button class="result" data-index="'+i+'">'+photo(p)+'<span>'+esc(p.brand)+' · '+esc(p.name)+'<small>'+esc(p.origin||p.type||p.family||'Uzupełnij nuty')+'</small></span></button>').join('')||'<p>Nie znaleziono zapachu. Wpisz go ręcznie.</p>';
 $$('#matches button').forEach((b,i)=>b.onclick=()=>edit({...results[i],code,wish:view===2}));
 };
 input.oninput();$('#manual').onclick=()=>edit({code,wish:view===2});$('#back').onclick=()=>add(false,code);
}
function valid(code){
 return /^(\d{8}|\d{12,14})$/.test(code)&&!/^0+$/.test(code)&&[...code].reverse().reduce((s,c,i)=>s+(+c)*(i%2?3:1),0)%10===0;
}
function resolve(brand,name){
 const b=norm(brand),n=norm(name);
 const result=catalog.find(p=>norm(p.brand)===b&&[norm(p.name),key(p),norm(p.name+p.type),norm(p.brand+p.name+p.type)].includes(n));
 return result||{brand,name};
}
async function lookup(raw){
 const code=raw.replace(/[\s-]/g,'');
 if(!valid(code)){$('#feedback').textContent='Sprawdź numer. Wpisz poprawny kod EAN lub UPC (8, 12, 13 lub 14 cyfr).';return}
 stop();
 return fromCode(code);
}
function add(scan=false,code=''){
 openPanel('Dodaj perfumy','<form id="barcodeForm"><div id="camera"></div><label class="field">Kod kreskowy EAN lub UPC<input inputmode="numeric" id="ean" placeholder="Wpisz cyfry spod kodu" maxlength="420" required value="'+esc(code)+'"></label><button class="btn primary wide">Znajdź perfumy</button></form><button class="btn wide" id="cameraBtn">'+icon('barcode')+'Skanuj kod aparatem</button><p role="status" id="feedback"></p><button class="btn wide" id="nameInstead">Szukaj po nazwie · Fragrantica.pl</button><p class="muted">Wpisz nazwę lub wklej link z Fragrantica.pl, aby znaleźć zapach wśród ponad 140 tys. profili. Po wybraniu perfum Jolove ułoży opis z dostępnych nut.</p>');
 $('#barcodeForm').onsubmit=e=>{e.preventDefault();const term=$('#ean').value.trim();if(/^[0-9 -]+$/.test(term))return lookup(term);byName();$('#find').value=term;$('#find').oninput()};
 $('#nameInstead').onclick=()=>{byName();$('#find').focus()};
 $('#cameraBtn').onclick=startCamera;
 if(scan)startCamera();else $('#ean').focus();
}
let scannerScript;
function loadScanner(){
 if(!scannerScript)scannerScript=new Promise((ok,fail)=>{
 const s=document.createElement('script');s.src='assets/zxing-browser.min.js';s.onload=ok;s.onerror=fail;document.head.append(s);
 });
 return scannerScript;
}
async function startCamera(){
 const box=$('#camera'),btn=$('#cameraBtn'),info=$('#feedback');
 box.innerHTML='<video autoplay playsinline muted></video>';
 const video=$('video');btn.hidden=true;info.textContent='Skieruj aparat na kod kreskowy opakowania.';
 let stream;
 try{
 await loadScanner();
 if(!video.isConnected||!modal.open)return;
 stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1280}},audio:false});
 if(!video.isConnected||!modal.open){stream.getTracks().forEach(t=>t.stop());return}
 const reader=new ZXingBrowser.BrowserMultiFormatOneDReader();
 const ctrl=await reader.decodeFromStream(stream,video,(r,err,controls)=>{
 if(!r||!valid(r.getText())||!video.isConnected)return;
 controls.stop();$('#ean').value=r.getText();box.innerHTML='';lookup(r.getText());
 });
 if(video.isConnected)camera=ctrl;else ctrl.stop();
 }catch{
 stream?.getTracks().forEach(t=>t.stop());box.innerHTML='';btn.hidden=false;info.textContent='Nie można uruchomić aparatu. Sprawdź uprawnienia lub wpisz kod ręcznie.';
 }
}
$('#add').onclick=()=>add();$('#scan').onclick=()=>add(true);
window.addEventListener('pagehide',stop);
$('#profile').onclick=$('#backup').onclick=()=>{
 openPanel('Moje dane','<p>Kolekcja i notatki są zapisane w tej przeglądarce. Pobierz kopię, zanim zmienisz telefon lub wyczyścisz dane witryny.</p><button class="btn primary wide" id="download">Pobierz kopię kolekcji</button><button class="btn wide" id="upload">Wczytaj kopię z pliku</button><input type="file" id="file" accept=".json" hidden><p id="fileStatus" role="status"></p>'+(state.items.some(p=>p.sample)?'<button id="purge" class="link">Usuń przykładowe flakony</button>':''));
 if($('#purge'))$('#purge').onclick=clearSamples;
 $('#download').onclick=()=>{
 const link=document.createElement('a');link.download='jolove-'+new Date().toISOString().slice(0,10)+'.json';
 link.href=URL.createObjectURL(new Blob([JSON.stringify(state)],{type:'application/json'}));link.click();setTimeout(()=>URL.revokeObjectURL(link.href),4000);
 };
 $('#upload').onclick=()=>$('#file').click();
 $('#file').onchange=async e=>{
 const input=e.target,file=input.files[0];if(!file)return;
 try{
 if(file.size>4000000)throw Error();
 const backup=JSON.parse(await file.text());
 const okay=x=>[x.name,x.brand,x.family].every(v=>typeof v==='string'&&v)&&Array.isArray(x.notes)&&x.notes.length&&x.notes.every(v=>typeof v==='string')&&['type','ml','memo','code'].every(k=>x[k]==null||typeof x[k]==='string');
 if(!Array.isArray(backup.items)||!backup.items.every(x=>typeof x.id==='string'&&okay(x))||!Object.entries(backup.learned).every(([k,v])=>valid(k)&&okay(v)))throw Error();
 if(!input.isConnected)return;
 openPanel('Wczytać kolekcję?','<p>Plik zawiera '+backup.items.length+' wpisów. Zastąpi obecną kolekcję i zapamiętane kody.</p><button class="btn primary wide" id="restore">Zastąp kolekcję</button>');
 $('#restore').onclick=()=>{state=backup;close();switchView(0);save('Wczytano kolekcję')};
 }catch{if(input.isConnected)$('#fileStatus').textContent='Nie można odczytać kopii. Wybierz plik JSON wyeksportowany z Jolove.'}
 };
};
$('#sources').onclick=()=>openPanel('Źródła i prywatność','<p>'+frInfo+'. Wyszukiwanie i profile korzystają z przetłumaczonego, skróconego indeksu danych, a oceny odzwierciedlają moment wykonania zestawienia. Aktualne recenzje są na polskiej karcie zapachu. Zdjęcia pobieramy z serwerów Fragrantiki lub producenta.</p><p>Kolekcja zostaje w tej przeglądarce. Obraz z aparatu służy wyłącznie do odczytu numeru na urządzeniu. Przy dodawaniu i edycji numer sprawdzamy w Open Beauty Facts, Open Products Facts, ProductGuru oraz Datakick. Przy otwieraniu profilu lub wyszukiwaniu nazwa produktu i marka mogą trafić do Scento lub Open Beauty Facts. Przeglądarka pobiera zdjęcia z serwisów źródłowych. Notatki zostają na urządzeniu.</p><p>Dane i zdjęcia od <a href="https://world.openbeautyfacts.org/">Open Beauty Facts</a> i <a href="https://world.openproductsfacts.org/">Open Products Facts</a>. <a href="beauty.js" download>Indeks produktów</a> (ODbL 1.0). Zdjęcia społecznościowe na licencji <a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA</a>. Data: <a href="https://myproduct.guru/">ProductGuru</a> (CC BY 4.0), <a href="https://www.gtinsearch.org/">Datakick</a>.</p><p>Profile i nuty na podstawie <a href="https://www.scento.com/perfume-database">Scento</a> (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>). Tłumaczenie, grupowanie, uzupełnienia i opisy przygotowano dla Jolove.</p><p>Kody z <a href="https://world.openbeautyfacts.org/">Open Beauty Facts</a> przez <a href="https://github.com/parfica/parfica-open-data">parfica</a>. <a href="barcodes.js" download>Uzupełniona baza kodów</a> jest dostępna na licencji <a href="https://opendatacommons.org/licenses/odbl/1-0/">ODbL 1.0</a>.</p><p>Ilustracje startowe wygenerowano za pomocą AI. Dane o nutach i dopasowania kodów mogą różnić się między wersjami zapachu. Sprawdź etykietę flakonu.</p>');
window.addEventListener('DOMContentLoaded',render);
if(offline)toast('Pamięć przeglądarki niedostępna. Pobierz kopię przed zamknięciem strony.');

