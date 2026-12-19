/* ---------- v2: sold moment, Gaadi Album, what's new ---------- */
const GAME_VER='2.1';
const ALB=[['desi','Desi cars',m=>m.cat==='c'&&m.type!=='bike'&&m.type!=='cv',150000],['vint','Vintage',m=>m.cat==='v',800000],
 ['two','Two-wheelers',m=>m.cat==='c'&&m.type==='bike',60000],['cv','Commercial',m=>m.cat==='c'&&m.type==='cv',150000],['imp','Videshi',m=>m.cat==='i',1500000]];
const albIds=g=>M.map((m,i)=>i).filter(i=>g[2](M[i]));
const albN=()=>Object.keys(S.alb).length;
function albCheck(){const done=[];ALB.forEach(g=>{if(S.albDone[g[0]])return;if(albIds(g).every(i=>S.alb[i])){S.albDone[g[0]]=S.day;S.cash+=g[3];addRep(3);done.push(g)}});return done}
const albCar=i=>({m:i,color:hash(M[i].name)%COLORS.length,cond:90,mods:[]});
function albumHTML(){const n=albN();
 let b=`<div class="shead"><div><h2>Gaadi Album</h2><p class="sub">Sell one of every model to fill it. Finish a set for a bonus.</p></div><button class="x" data-a="close" aria-label="Close">✕</button></div>
 <div class="kv"><span>Models sold</span><b>${n} / ${M.length}</b></div><div class="albp"><span style="width:${n/M.length*100}%"></span></div>`;
 ALB.forEach(g=>{const ids=albIds(g),got=ids.filter(i=>S.alb[i]).length;
  b+=`<div class="albh"><h3>${g[1]}</h3><span class="${S.albDone[g[0]]?'done':''}">${S.albDone[g[0]]?'Complete ✓':got+' / '+ids.length+' · bonus '+short(g[3])}</span></div><div class="albg">`+
  ids.map(i=>{const a=S.alb[i];return `<div class="albi ${a?'':'no'}">${art(albCar(i))}<b>${esc(M[i].name)}</b>${a?`<small>Sold ${a[0]}×</small><small class="${a[1]>=0?'pos':'negc'}">Best ${a[1]>=0?'+':'−'}${short(Math.abs(a[1]))}</small>`:'<small>Not yet sold</small>'}</div>`}).join('')+`</div>`});
 return `<div class="scrim" data-a="scrim"><div class="sheet" role="dialog" aria-modal="true">${b}</div></div>`}
function newsHTML(){return `<div class="scrim" data-a="scrim"><div class="sheet" role="dialog" aria-modal="true"><div class="shead"><div><h2>Resale King ${GAME_VER}</h2><p class="sub">What's new</p></div><button class="x" data-a="close" aria-label="Close">✕</button></div>
 <ul class="wn"><li><b>New name: Resale King: Car Dealer Tycoon</b>, a Saffron Studio game, with a new opening screen (tap to skip). Your dealership keeps its own name, and you can still rename it in Dukaan.</li><li><b>Bik gayi!</b> Every sale now gets its own moment, with your profit counted up.</li><li><b>Gaadi Album.</b> Sell one of every model. Finish a set (Desi, Vintage, Two-wheelers, Commercial, Videshi) for a big bonus. Find it in the Dukaan tab.</li><li>All vehicles have new showroom names.</li><li>Car pictures no longer shrink inside long screens on small phones.</li><li>Lighter, cleaner code.</li></ul>
 <div class="btns"><button class="btn gold" data-a="close">Chalo, business karte hain</button></div></div></div>`}
const _sheetHTML=sheetHTML;sheetHTML=function(){const k=UI.sheet&&UI.sheet.k;return k==='album'?albumHTML():k==='news'?newsHTML():_sheetHTML()};
const _vShop=vShop;vShop=function(){const n=albN(),nx=ALB.find(g=>!S.albDone[g[0]]);
 const card=`<div class="car"><div class="cname">Gaadi Album</div><div class="kv"><span>Models sold</span><b>📘 ${n} / ${M.length}</b></div><div class="albp"><span style="width:${n/M.length*100}%"></span></div>${nx?`<div class="cmeta">Next set bonus: <b>${nx[1]}</b>, ${albIds(nx).filter(i=>S.alb[i]).length} of ${albIds(nx).length} done, pays ${short(nx[3])}.</div>`:'<div class="cmeta">Every set complete. Asli Car King!</div>'}<div class="btns"><button class="btn" data-a="album">Open album</button></div></div>`;
 const h=_vShop(),i=h.indexOf('<div class="car"><div class="cname">Trophies');
 return (i<0?h+card:h.slice(0,i)+card+h.slice(i))+`<div class="ver">Resale King v${GAME_VER} · Saffron Studio · <button class="lnk" data-a="news">What's new</button></div>`};
let soldT=0;const D_SOLD=matchMedia('(prefers-reduced-motion:reduce)').matches?0:650;
function showSold(c,who,amt,profit,chips){const el=document.getElementById('sold')||document.getElementById('app').appendChild(Object.assign(document.createElement('div'),{id:'sold'}));
 el.setAttribute('data-a','soldx');el.setAttribute('role','status');
 el.innerHTML=`<div class="soldc"><div class="stamp ${profit<0?'loss':''}">${profit<0?'BIK GAYI…':'BIK GAYI!'}</div>${icar(c)}<div class="sname">${esc(M[c.m].name)}</div><div class="sto">${esc(who)} ne ${inr(amt)} mein li</div>
 <div class="sprof ${profit<0?'negc':''}">${profit<0?'−':'+'}<span id="spn">${inr(0).replace('₹','₹')}</span></div><div class="slab">${profit<0?'Nuksaan':'Munafa'} on this deal</div>
 ${chips.length?`<div class="schips">${chips.map(x=>`<span class="${x[1]?'hot':''}">${x[0]}</span>`).join('')}</div>`:''}<div class="stap">Tap to continue</div></div>`;
 el.style.display='flex';const sp=el.querySelector('#spn'),v=Math.abs(profit),t0=performance.now(),D=matchMedia('(prefers-reduced-motion:reduce)').matches?0:750;
 const step=t=>{const k=D?Math.min(1,(t-t0)/D):1;sp.textContent=inr(Math.round(v*(1-Math.pow(1-k,3))/100)*100);if(k<1&&el.style.display!=='none')requestAnimationFrame(step)};requestAnimationFrame(step);
 clearTimeout(soldT);soldT=setTimeout(hideSold,4200)}
function hideSold(){const el=document.getElementById('sold');if(el)el.style.display='none'}
const _sell=sell;sell=function(oid,amt){const o=S.offers.find(x=>x.id===oid),c=o&&findC(o.car);const n0=S.sold,p0=S.profit,best0=S.st.best||0;
 _sell(oid,amt);if(!c||S.sold===n0)return;const profit=S.profit-p0,chips=[],fresh=!S.alb[c.m];
 const a=S.alb[c.m]||[0,profit];a[0]++;a[1]=Math.max(a[1],profit);S.alb[c.m]=a;
 if(fresh)chips.push(['📘 New in album · '+albN()+'/'+M.length,1]);
 if(profit>best0&&n0>0)chips.push(['🏅 Best flip ever',1]);
 if(S.dstreak>=2)chips.push(['🔥 '+S.dstreak+' profitable in a row',0]);
 albCheck().forEach(g=>{chips.push(['🏆 '+g[1]+' set complete · +'+short(g[3]),1]);setTimeout(()=>toast('📘 '+g[1]+' album set complete! Bonus '+inr(g[3])+' and +3 reputation.'),1200)});
 setTimeout(()=>showSold(c,o.who,amt,profit,chips),D_SOLD)};
addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el)return;const a=el.dataset.a;
 if(a==='soldx'){clearTimeout(soldT);hideSold()}else if(a==='album')UI.sheet={k:'album'};else if(a==='news')UI.sheet={k:'news'}},true);
function initV2(){S.alb=S.alb||{};S.albDone=S.albDone||{};
 if(S.ver!==GAME_VER){if(S.ver||S.day>1||S.sold)UI.sheet=UI.sheet||{k:'news'};S.ver=GAME_VER}}
