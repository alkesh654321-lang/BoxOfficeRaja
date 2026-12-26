/* =====================================================================
   v2.4: collectible landmarks
   Art: lmkArt(k) is the ONLY place that draws a landmark. Swap the emoji
   for an <img> later and everything else stays the same.
   ===================================================================== */
const LMK=[
 {k:'diner',ic:'🍔',n:'Classic 1950s diner',nb:'maple',r:0,p:420000,y:.06,d:'Chrome stools, a neon sign and the best milkshakes in town. Locals adore it.'},
 {k:'mill',ic:'🌾',n:'Old water mill',nb:'rust',r:0,p:380000,y:.05,d:'A working 1880s mill by the creek. Tourists come for the fresh bread.'},
 {k:'ranch',ic:'🐎',n:'Horse ranch',nb:'rust',r:0,p:650000,y:.05,d:'Forty acres, red barns and six very spoiled horses.'},
 {k:'mansion',ic:'🏡',n:'Victorian mansion',nb:'old',r:1,p:1800000,y:.04,d:'Turrets, stained glass and a ballroom. A true showpiece.'},
 {k:'theatre',ic:'🎭',n:'Art deco theatre',nb:'old',r:1,p:2400000,y:.055,d:'Gold leaf, velvet seats and sold-out shows every weekend.'},
 {k:'boathouse',ic:'⛵',n:'Lakeside boat club',nb:'lake',r:1,p:3200000,y:.05,d:'Members pay a fortune to keep their boats here.'},
 {k:'vineyard',ic:'🍇',n:'Hillside vineyard',nb:'hill',r:1,p:4500000,y:.05,d:'Award-winning wine and sunset views over the whole city.'},
 {k:'observatory',ic:'🔭',n:'Old observatory',nb:'hill',r:2,p:7000000,y:.035,d:'A copper-domed observatory turned into the most famous home in the city.'},
 {k:'castle',ic:'🏰',n:'Historic castle',nb:'hill',r:2,p:14000000,y:.035,d:'Built by a homesick railway baron. Real towers, and a real moat.'},
 {k:'estate',ic:'🏖️',n:'Beachfront estate',nb:'ocean',r:2,p:18000000,y:.04,d:'A private beach, three pools and a helipad.'},
 {k:'penthouse',ic:'🌃',n:'Sky penthouse',nb:'lake',r:2,p:22000000,y:.04,d:'The top three floors of the tallest tower, with a glass-floored pool.'},
 {k:'island',ic:'🏝️',n:'Private island',nb:'ocean',r:2,p:35000000,y:.03,d:'Your own island, a short boat ride off Ocean Drive.'}];
const RAR=[{n:'Common',col:'#4E8A60',lv:1},{n:'Rare',col:'#2F7FB5',lv:3},{n:'Legendary',col:'#B8860B',lv:5}];
const SETS=[{n:'Country set',ic:'🌾',ks:['mill','ranch','diner','vineyard']},{n:'Heritage set',ic:'🏛️',ks:['mansion','theatre','observatory','castle']},{n:'Waterfront set',ic:'🌊',ks:['boathouse','estate','penthouse','island']}];
const gLM=k=>LMK.find(l=>l.k===k);
function lmkArt(k,size){const L=gLM(k),R0=RAR[L.r];return `<div class="lma" style="--rc:${R0.col};--sz:${size||64}px"><span>${L.ic}</span></div>`}
const ownsL=k=>(S.lmk||[]).some(x=>x.k===k);
const lmkPrice=L=>r500(L.p*S.mkt[L.nb]*(gNB(L.nb).ppsf/NB0[L.nb].ppsf));
const setDone=s=>s.ks.every(ownsL);
const setBonus=k=>SETS.filter(s=>s.ks.includes(k)&&setDone(s)).length*.2;
const lmkInc=x=>Math.round(x.v*gLM(x.k).y/52*(1+setBonus(x.k)));
const lmkVal=()=>(S.lmk||[]).reduce((a,x)=>a+x.v,0);
const lmkIncome=()=>(S.lmk||[]).reduce((a,x)=>a+lmkInc(x),0)*(typeof idM==='function'?idM('inv'):1);

function lmkTick(){S.lmk=S.lmk||[];S.lmkHeld=S.lmkHeld||{};
 S.lmk.forEach(x=>{x.v*=1.0015;const i=lmkInc(x);S.cash+=i;x.earned=(x.earned||0)+i});
 const o=S.lmkOn;
 if(o){const L=gLM(o.k);
  if(!o.rv&&S.wk-o.wk>=2&&R()<.15||S.wk>=o.until){const c=RVA().filter(r=>rvFits(r,L.nb)&&rvState(r.id).w>o.price*1.3);S.lmkOn=null;
   if(c.length){const r=pickRival(c,{nb:L.nb,seen:o.seen});S.lmkHeld[o.k]={rv:r.id,wk:S.wk};rvState(r.id).w-=o.price*.2;news(r.e+' '+r.n+' bought the '+L.n.toLowerCase()+'. It\'s off the market.');if(o.seen)queue({k:'lmklost',lk:o.k,rv:r.id});heatAdd(r.id,1)}
   else news('🏷️ The '+L.n.toLowerCase()+' was taken off the market. It may come back one day.')}
  return}
 if(R()>.045||S.wk<10)return;
 Object.entries(S.lmkHeld).forEach(([k,h])=>{if(S.wk-h.wk>=80&&R()<.15&&!S.lmkOn&&RAR[gLM(k).r].lv<=S.lv+1){const L=gLM(k),r=gRV(h.rv);delete S.lmkHeld[k];S.lmkOn={k,price:r500(lmkPrice(L)*1.15),wk:S.wk,until:S.wk+12,rv:h.rv};paper(r.n+' is selling the '+L.n.toLowerCase(),'One of the city\'s rarest properties is back on the market.','Asking '+money(S.lmkOn.price)+'. Collectors, move fast.',L.ic)}});
 if(S.lmkOn)return;
 const c=LMK.filter(L=>!ownsL(L.k)&&!S.lmkHeld[L.k]&&RAR[L.r].lv<=S.lv+1);if(!c.length)return;
 const L=pick(c);S.lmkOn={k:L.k,price:r500(lmkPrice(L)*(.95+R()*.15)),wk:S.wk,until:S.wk+12};queue({k:'lmk',lk:L.k,ann:1})}
function lmkBuy(useLoan){const o=S.lmkOn;if(!o)return;const L=gLM(o.k),cl=closing(o.price),loan=useLoan?Math.min(Math.round(o.price*.5),Math.max(0,o.price+cl-S.cash+5000)):0;
 if(S.cash+loan<o.price+cl)return toast('Not enough cash.');S.cash+=loan-o.price-cl;led('lmk',loan-o.price-cl);S.debt+=loan;S.lmk=S.lmk||[];S.lmk.push({k:o.k,paid:o.price,v:o.price,wk:S.wk,loan});S.lmkOn=null;
 if(o.rv){const x=rvState(o.rv);if(x)x.w+=o.price*.3}addInf(L.nb,3);S.stat.lmk=(S.stat.lmk||0)+1;
 const ns=SETS.filter(s=>s.ks.includes(L.k)&&setDone(s));paper('New owner for the '+L.n.toLowerCase(),'The city\'s most talked-about deal of the week.',ns.length?ns[0].n+' complete! Every landmark in it now earns 20% more.':'It now earns you about '+money(lmkInc(S.lmk[S.lmk.length-1]))+' a week.',L.ic);sfx('fanfare');save()}
function lmkSell(k,amt){const i=S.lmk.findIndex(x=>x.k===k);if(i<0)return;const x=S.lmk[i],fee=r500(amt*.02);S.cash+=amt-fee-(x.loan||0);led('lmk',amt-fee-(x.loan||0));S.debt=Math.max(0,S.debt-(x.loan||0));const pr=amt-fee-x.paid+(x.earned||0);S.profit+=pr;S.lmk.splice(i,1);
 news('🏷️ You sold the '+gLM(k).n.toLowerCase()+' to a collector for '+money(amt)+'.');sfx('cash');save()}

/* ---------- views ---------- */
function vLmkOn(){const o=S.lmkOn;if(!o)return '';const L=gLM(o.k),R0=RAR[L.r],left=o.until-S.wk;
 return `<button class="card lmon" data-a="lmk" data-v="${L.k}"><div class="row">${lmkArt(L.k,58)}<div style="flex:1;text-align:left"><span class="tag" style="background:${R0.col};color:#fff">🏆 ${R0.n} landmark</span><h3>${L.n}</h3><small class="sub">${gNB(L.nb).n} · ${wkT(left)} left ${rtc(left)}</small><div class="price">${money(o.price)}</div></div></div></button>`}
function vCollection(){const n=(S.lmk||[]).length;
 return `<div class="card"><div class="row"><h3 style="flex:1">🏆 Landmark collection</h3><small class="sub">${n} of ${LMK.length}</small></div><div class="lmg">${LMK.map(L=>{const own=ownsL(L.k),held=(S.lmkHeld||{})[L.k],R0=RAR[L.r];
  return `<button class="lmt ${own?'own':held?'held':'lock'}" data-a="lmk" data-v="${L.k}" style="--rc:${R0.col}"><span class="e">${own||held?L.ic:'❔'}</span>${held&&!own?`<span class="hb" style="background:${gRV(held.rv).col}">${gRV(held.rv).e}</span>`:''}<small>${own||held?L.n:R0.n}</small></button>`}).join('')}</div>
 <div class="sets">${SETS.map(s=>`<div class="kv"><span>${s.ic} ${s.n}</span><b class="${setDone(s)?'pos':''}">${s.ks.filter(ownsL).length} of ${s.ks.length}${setDone(s)?' · +20% income':''}</b></div>`).join('')}</div>
 <p class="sub">Landmarks appear for sale now and then. They earn every week, grow in value, and complete sets for bonus income. Rivals collect them too.</p></div>`}
function lmkPins(nb){return (S.lmk||[]).filter(x=>gLM(x.k).nb===nb).map((x,i)=>{const [px,py]=spot(nb,x.k.length*131+i*17);return `<text x="${px}" y="${py+5}" text-anchor="middle" font-size="15">${gLM(x.k).ic}</text>`}).join('')}
function shLmk(s){const L=gLM(s.lk),R0=RAR[L.r],own=(S.lmk||[]).find(x=>x.k===L.k),o=S.lmkOn&&S.lmkOn.k===L.k?S.lmkOn:null,held=(S.lmkHeld||{})[L.k],st=SETS.find(q=>q.ks.includes(L.k));
 let b=`<div class="center">${lmkArt(L.k,104)}<span class="tag" style="background:${R0.col};color:#fff">${R0.n} landmark</span><h2 style="margin-top:6px">${L.n}</h2><p class="sub">${gNB(L.nb).n}</p></div><div class="card"><p class="sub">${L.d}</p><div class="kv"><span>Part of</span><b>${st.ic} ${st.n} (${st.ks.filter(ownsL).length} of ${st.ks.length})</b></div></div>`;
 if(own){if(!s.off)s.off=r500(own.v*(.97+R()*.15));b+=`<div class="card"><div class="kv"><span>Worth now</span><b>${money(own.v)}</b></div><div class="kv"><span>You paid</span><b>${money(own.paid)}</b></div><div class="kv"><span>Income</span><b class="pos">${money(lmkInc(own))}/week</b></div><div class="kv"><span>Earned so far</span><b class="pos">${money(own.earned||0)}</b></div></div>
  <div class="card"><h3>A collector's offer</h3><div class="opt"><b>Private collector</b><small>After the 2% fee</small><span class="c">${money(s.off,false)}</span></div><button class="btn alt" data-a="lmksell" data-v="${L.k}">Sell the ${L.n.toLowerCase()}</button></div><button class="btn" data-a="close">Keep it</button>`;return b}
 if(o){o.seen=1;const cl=closing(o.price),need=Math.max(0,o.price+cl-S.cash),loan=Math.round(o.price*.5),inc=Math.round(o.price*L.y/52);
  b+=`<div class="card"><small class="sub">Asking price${o.rv?' · sold by '+esc(gRV(o.rv).n):''}</small><div class="big">${money(o.price)}</div><p class="sub">+ ${money(cl,false)} closing costs. Earns about <b>${money(inc)}/week</b> and grows in value. ${wkT(o.until-S.wk)} (⏱ ${rt(o.until-S.wk)}) before it's gone.</p></div>
  <div class="note rvn" style="--c:#B8336A">👀 Rival collectors are watching this one. Wait too long and it could vanish into a rival's collection for a year or more.</div>
  ${need>0?`<p class="sub">You're ${money(need,false)} short. The bank lends up to half the price on landmarks.</p>`:''}<div class="btns"><button class="btn go" data-a="lmkbuy" ${need>0?'disabled':''}>Buy it</button>${need>0?`<button class="btn" data-a="lmkbuyL" ${need>loan?'disabled':''}>Buy with a loan</button>`:''}</div><button class="btn alt" data-a="close">Maybe later</button>`;return b}
 if(held){const r=gRV(held.rv);b+=`<div class="note rvn" style="--c:${r.col}">${r.e} <b>${esc(r.n)}</b> owns this landmark. Rivals sometimes sell after a year or so.</div>`}
 else b+=`<div class="note">${RAR[L.r].lv>S.lv+1?`🔒 Landmarks like this appear once you reach ${LV[Math.min(6,RAR[L.r].lv-1)].n}.`:'Keep an eye on the Market. It could come up for sale any week.'}</div>`;
 return b+'<button class="btn" data-a="close">Back</button>'}
function shLmkLost(s){const L=gLM(s.lk),r=gRV(s.rv);return `<div class="center">${lmkArt(L.k,90)}<h2>Gone!</h2><p class="sub">${esc(r.n)} bought the ${L.n.toLowerCase()} you were looking at. ${esc(pick(r.say))}</p></div><div class="note">Rivals usually sell landmarks again after a year or so. Keep watching.</div><button class="btn" data-a="close">Next time</button>`}
function lmkClick(a,v,s){
 if(a==='lmk'){openSheet({k:'lmk',lk:v});return 1}
 if(a==='lmkbuy'||a==='lmkbuyL'){const k=S.lmkOn&&S.lmkOn.k;lmkBuy(a==='lmkbuyL');if(k&&ownsL(k)){UI.sheet={k:'lmk',lk:k};renderSheet();render();confetti(120)}return 1}
 if(a==='lmksell'){lmkSell(v,s.off);UI.sheet=null;renderSheet();render();return 1}
 return 0}

/* ---------- ambitions & achievements ---------- */
AMB.splice(AMB.length-1,0,{k:'col',ic:'🏆',n:'The collector',d:'Own all 12 landmarks at the same time.',ok:()=>(S.lmk||[]).length>=12,rew:10000000});
ACH.push(['lmk1','First landmark','Buy your first landmark.',()=>(S.lmk||[]).length>=1],['set1','Full set','Complete a landmark set.',()=>SETS.some(setDone)]);
