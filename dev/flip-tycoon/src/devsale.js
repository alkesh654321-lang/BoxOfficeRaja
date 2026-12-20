/* =====================================================================
   v2.7: you set the price, you haggle
   Developments get an asking price and real investor negotiation.
   Every offer (buyers, investors, rivals, celebrities) can be countered.
   ===================================================================== */
const INVN=[['🏦','Harborview Capital'],['🧓','Northgate Pension Fund'],['🏢','Bluestone Property Trust'],['👪','Atlas Family Office'],['💼','Meridian Holdings'],['🌍','Copperleaf Partners'],['🏨','Grandview Hotels'],['🛍️','Crestmark Retail']];
function devOffers(d){if(d.state==='build')return;d.offWk=S.wk;const v=devValue(d),ib=1+infl(d.nb)[2],rb=d.state==='rent'?1.03:1;
 d.offs=(d.offs||[]).filter(o=>S.wk-o.wk<5&&o.st===d.state);const p=d.ask?clamp(1.75-d.ask/v,.04,.9):.55,n=(R()<p?1:0)+(R()<p*.45?1:0);
 for(let i=0;i<n&&d.offs.length<3;i++){const [ic,who]=pick(INVN),max=r500(v*(.95+R()*.15)*ib*rb),amt=d.ask&&d.ask<=max?d.ask:r500(Math.min(max*(.86+R()*.09),d.ask||Infinity));d.offs.push({id:nid(),ic,who,amt,max,pat:1+(R()<.5?1:0),wk:S.wk,st:d.state})}
 d.off=d.offs.slice().sort((a,b)=>b.amt-a.amt)[0]||null}
devOffer=function(d){devOffers(d)};
const _devTick=devTick;devTick=function(d){_devTick(d);if(d.state!=='build'&&d.offWk!==S.wk&&S.dev.includes(d))devOffers(d)};
function devCounter(d,o,pct){const target=pct==='ask'?(d.ask||r500(o.amt*1.1)):r500(o.amt*(1+pct));
 if(target<=o.max){o.amt=target;o.ok=1;o.say='"Agreed. Send the paperwork."';sfx('cash');return}
 o.pat--;if(o.pat<0||target>o.max*1.08){d.offs=d.offs.filter(x=>x!==o);d.off=d.offs.slice().sort((a,b)=>b.amt-a.amt)[0]||null;toast('🚪 '+o.who+' walked away from the deal.');sfx('thud');return}
 o.amt=r500(Math.min(o.max,(o.amt+o.max)/2+(o.max-o.amt)*.3));o.say=o.amt>=o.max?'"'+money(o.amt,false)+' is as high as our board will go."':'"We can do '+money(o.amt,false)+'. That\'s a strong offer."';sfx('tick')}
function vDevSale(d,inv){if(d.state==='build')return '';const v=devValue(d),O=(d.offs||[]).slice().sort((a,b)=>b.amt-a.amt),U=UI.dsale||(UI.dsale={});const sp=U[d.id]||d.ask||r500(v*1.05);
 let s='';if(d.state==='done')s+=`<div class="note good">🎉 Finished! Sell it, or keep it and collect ${money(devInc(d))} a week.</div><button class="btn" data-a="dkeep" data-v="${d.id}">🔑 Keep it and earn ${money(devInc(d))}/week</button>`;
 s+=`<div class="card"><h3>${d.state==='plot'?'Sell the land':'Sell to an investor'}</h3><div class="kv"><span>Worth about</span><b>${money(v)}</b></div>${d.ask?`<div class="kv"><span>Your asking price</span><b>${money(d.ask)}</b></div>`:''}
 <input type="range" id="dpr" min="${r500(v*.8)}" max="${r500(v*1.35)}" step="500" value="${sp}" aria-label="Asking price"><div class="row"><div style="flex:1" class="price" id="dpv">${money(sp,false)}</div><small class="sub" id="dpn">${sp>v*1.12?'High: investors will be slow':sp<v*.96?'Low: quick sale':'Fair price'}</small></div>
 <div class="btns"><button class="btn" data-a="dlist" data-v="${d.id}">${d.ask?'Change the asking price':'Set this asking price'}</button>${d.ask?`<button class="btn alt" data-a="dunlist" data-v="${d.id}">Remove it</button>`:''}</div><p class="sub">Investors look every week. Ask near its worth for quick offers, or ask more and wait. An investor whose limit is above your price pays it in full.</p></div>`;
 if(O.length)s+=O.map(o=>{const pr=o.amt-r500(o.amt*.02)-inv+(d.earned||0);return `<div class="bo ${o.ok?'ok':''}"><div class="row"><span class="bav">${o.ic||'💼'}</span><div style="flex:1"><b>${esc(o.who)}</b><small class="sub">Investor</small></div></div>${o.say?`<div class="say">${esc(o.say)}</div>`:''}
  <div class="price">${money(o.amt,false)}</div><small class="sub">Profit after the 2% fee ${pr>=0?'+':''}${money(pr)}</small>
  <div class="btns"><button class="btn go" data-a="dacc" data-v="${d.id}:${o.id}">Accept</button>${o.ok?'':`<button class="btn alt" data-a="dctro" data-v="${o.id}">Counter</button>`}<button class="btn alt" data-a="ddec" data-v="${d.id}:${o.id}">Decline</button></div>
  ${UI.ctr===o.id?`<div class="ctr"><small class="sub">Ask for more:</small><div class="btns"><button class="btn sm alt" data-a="dctr" data-v="${d.id}:${o.id}:0.03">+3%</button><button class="btn sm alt" data-a="dctr" data-v="${d.id}:${o.id}:0.06">+6%</button><button class="btn sm alt" data-a="dctr" data-v="${d.id}:${o.id}:ask">${d.ask?'My asking price':'+10%'}</button></div></div>`:''}</div>`}).join('');
 else s+='<div class="note">No investor offers yet. Investors look every week. A lower asking price brings them faster.</div>';
 return s}
function dsClick(a,v,s){
 if(a==='dlist'){const d=S.dev.find(x=>x.id==v),el=$('dpr');if(d&&el){d.ask=+el.value;d.offs=(d.offs||[]).filter(o=>o.amt>=d.ask*.85);toast('🏷️ Asking price set: '+money(d.ask,false)+'.');save()}renderSheet();return 1}
 if(a==='dunlist'){const d=S.dev.find(x=>x.id==v);if(d){delete d.ask;save()}renderSheet();return 1}
 if(a==='dacc'){const [di,oi]=v.split(':'),d=S.dev.find(x=>x.id==di),o=d&&(d.offs||[]).find(x=>x.id==oi);if(!o)return 1;d.off=o;UI.sheet=null;sellDev(d);renderSheet();render();nextQueue();return 1}
 if(a==='ddec'){const [di,oi]=v.split(':'),d=S.dev.find(x=>x.id==di);if(d){d.offs=(d.offs||[]).filter(x=>x.id!=oi);d.off=d.offs.slice().sort((a,b)=>b.amt-a.amt)[0]||null;save()}renderSheet();return 1}
 if(a==='dctro'){UI.ctr=UI.ctr===+v?null:+v;renderSheet();return 1}
 if(a==='dctr'){const [di,oi,pc]=v.split(':'),d=S.dev.find(x=>x.id==di),o=d&&(d.offs||[]).find(x=>x.id==oi);if(o)devCounter(d,o,pc==='ask'?'ask':+pc);UI.ctr=null;renderSheet();save();return 1}
 return 0}
document.addEventListener('input',e=>{if(e.target.id!=='dpr'||!UI.sheet)return;const d=S.dev.find(x=>x.id===UI.sheet.id);if(!d)return;const p=+e.target.value,v=devValue(d);(UI.dsale||(UI.dsale={}))[d.id]=p;$('dpv').textContent=money(p,false);$('dpn').textContent=p>v*1.12?'High: investors will be slow':p<v*.96?'Low: quick sale':'Fair price'});

/* ---------- counter any house offer (rivals, celebrities, events too) ---------- */
const _counter=counter;counter=function(h,o,pct){if(!o.b){o.nb2=o.nb2||{max:r500(o.amt*(1.01+R()*.07)),pat:1,k:null};const b=o.nb2,target=pct==='ask'?h.price:r500(o.amt*(1+pct));
  if(target<=b.max){o.amt=target;o.ok=1;o.say='"Fine. You drive a hard bargain."';sfx('cash');return}b.pat--;if(b.pat<0||target>b.max*1.08){h.offers=h.offers.filter(x=>x!==o);toast('🚪 '+o.who+' withdrew the offer.');sfx('thud');return}
  o.amt=r500(Math.min(b.max,(o.amt+b.max)/2));o.say='"'+money(o.amt,false)+', and that\'s final."';sfx('tick');return}_counter(h,o,pct)};

/* ---------- clear feedback for every new week ---------- */
function weekFlash(){const b=document.querySelector('header .next'),w=document.querySelector('.brand small');if(b){b.classList.remove('flash');void b.offsetWidth;b.classList.add('flash')}if(w){w.classList.add('wkf')}if(UI.sheet)toast('📅 Week '+S.wk)}
function reportErr(e){try{localStorage.setItem('flipErr',JSON.stringify({m:String(e&&e.message),s:String(e&&e.stack||'').slice(0,300),wk:S&&S.wk,v:GAME_VER}))}catch(_){}}
window.addEventListener('error',e=>{try{toast('⚠️ Something went wrong: '+String(e.message||'').slice(0,60)+'. Your game is saved.');localStorage.setItem('flipErr',JSON.stringify({m:String(e.message),f:e.filename&&String(e.filename).slice(-30),l:e.lineno,wk:S&&S.wk,v:GAME_VER}))}catch(_){}});

const _startBuild3=startBuild;startBuild=function(d,t,ql){_startBuild3(d,t,ql);if(d.state==='build'){d.offs=[];d.off=null;delete d.ask}};
