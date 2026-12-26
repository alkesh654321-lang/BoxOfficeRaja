/* ===== v3.2 Your cities: nothing is ever lost =====
   Every city you leave (by Legacy or by Start over) is kept in localStorage 'flipCities'.
   You can go back to any of them. Old cities keep working while you are away (normal away rules). */
const CITYK='flipCities',CITYMAX=12;
function citiesGet(){try{return JSON.parse(localStorage.getItem(CITYK))||[]}catch(_){return []}}
function citiesPut(L){try{localStorage.setItem(CITYK,JSON.stringify(L));return 1}catch(_){toast('⚠️ Phone storage is full, so your city could not be saved. Free some space or save a backup code first.');return 0}}
function cityId(){if(!S.cid)S.cid='c'+Date.now().toString(36)+Math.floor(Math.random()*1e4);return S.cid}
function cityCard(s,data){return {id:s.cid,n:(s.city&&s.city.n)||'Your city',wk:s.wk,lv:s.lv,nw:Math.round(netWorth()),leg:!!s.legDone,ts:Date.now(),data}}
function cityArchive(){cityId();S.ts=Date.now();const L=citiesGet().filter(c=>c.id!==S.cid);L.unshift(cityCard(S,JSON.stringify(S)));L.sort((a,b)=>b.ts-a.ts);if(L.length>CITYMAX)toast('Your oldest saved city was removed. You can keep '+CITYMAX+' saved cities.');return citiesPut(L.slice(0,CITYMAX))}
function cityGo(id){const L=citiesGet(),c=L.find(x=>x.id===id);if(!c)return toast('That city could not be found.');
 let s;try{s=JSON.parse(c.data)}catch(_){return toast('That city could not be opened.')}
 S.ts=Date.now();if(!cityArchive())return;
 S=mig(s);cityId();syncWorld();repairAll();retroXfer();awayCatchUp();conTick();plotsTick();save();
 citiesPut(citiesGet().filter(x=>x.id!==id));
 if(typeof C3!=='undefined')C3.sig='';QUEUE=[];UI.sheet=null;UI.tab='market';UI.nb='all';renderSheet();render();scrollTo(0,0);
 toast('🏙️ Welcome back to '+c.n+'.')}
/* keep the old city when starting a legacy */
const _startLegacyC=startLegacy;startLegacy=function(){cityId();S.legDone=1;if(!cityArchive()){S.legDone=0;return}_startLegacyC();cityId();save()};
const _shLegAsk=shLegAsk;shLegAsk=function(){return _shLegAsk().replace('Your houses, buildings and money stay behind.','Your old city stays safe with all its houses, buildings and money. You can go back any time from <b>Company → Your cities</b>.')};
/* keep the old game when starting over */
const _shReset=shReset;shReset=function(){return _shReset().replace('Your houses and money will be lost.','Your current game is kept safe in <b>Company → Your cities</b>. You can go back to it any time.')};
document.addEventListener('click',e=>{const el=e.target.closest&&e.target.closest('[data-a]');if(!el)return;const a=el.dataset.a;
 if(a==='reset'){if(!cityArchive()){e.stopImmediatePropagation();e.preventDefault();return}}
 else if(a==='legask'&&S.legDone){e.stopImmediatePropagation();e.preventDefault();toast('You already passed on the legacy of this city. Start the next one from your newest city.')}
 else if(a==='citygo'){e.stopImmediatePropagation();e.preventDefault();openSheet({k:'citygo',id:el.dataset.v})}
 else if(a==='citygo2'){e.stopImmediatePropagation();e.preventDefault();cityGo(el.dataset.v)}},true);
/* sheet: confirm switching */
function shCityGo(){const c=citiesGet().find(x=>x.id===UI.sheet.id);if(!c)return head('City not found')+'<div class="btns"><button class="btn alt" data-a="close">Close</button></div>';
 return head('🏙️ Go to '+esc(c.n)+'?')+`<div class="card"><p class="sub">Your current city, ${esc((S.city&&S.city.n)||'this city')}, is saved first. You can come back to it any time.</p><p class="sub">While you were away, ${esc(c.n)} kept working: crews finished jobs and tenants paid rent, up to the usual limit.</p></div><div class="btns"><button class="btn alt" data-a="close">Stay here</button><button class="btn go" data-a="citygo2" data-v="${esc(c.id)}">Go to ${esc(c.n)}</button></div>`}
/* Company tab card */

const _vCompanyC=vCompany;vCompany=function(){return _vCompanyC()+vCities()};
