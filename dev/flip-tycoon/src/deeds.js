/* =====================================================================
   v3.0 GOLDEN DEEDS & SIGNATURE PROPERTIES
   Tiered achievements (bronze / silver / gold) pay 1 / 2 / 4 Golden Deeds.
   Deeds can only come from achievements. Signature properties need deeds
   AND money, and are built on the real-world clock (1 to 24 hours).
   ===================================================================== */
const MT=['Bronze','Silver','Gold'],MI=['🥉','🥈','🥇'],MD=[1,2,4];
const MS=[
 {id:'flip',ic:'🏷️',fam:'Flipping',n:'Deal maker',t:[5,25,100],v:()=>S.stat.sold||0,d:n=>'Sell '+n+' houses or buildings'},
 {id:'best',ic:'💰',fam:'Flipping',n:'Big win',t:[50000,250000,1000000],v:()=>S.best||0,d:n=>'Make '+money(n)+' profit on one deal',m:1},
 {id:'reno',ic:'🔨',fam:'Makeovers',n:'Renovator',t:[10,50,150],v:()=>S.stat.renos||0,d:n=>'Finish '+n+' renovations'},
 {id:'master',ic:'⭐',fam:'Makeovers',n:'Masterpieces',t:[1,5,20],v:()=>S.stat.master||0,d:n=>'Score 90+ on '+n+' makeover'+(n>1?'s':'')},
 {id:'finds',ic:'🎁',fam:'Makeovers',n:'Treasure hunter',t:[3,10,25],v:()=>S.stat.finds||0,d:n=>'Make '+n+' lucky finds'},
 {id:'duels',ic:'⚔️',fam:'Rivals',n:'Duellist',t:[1,5,15],v:()=>S.stat.duels||0,d:n=>'Win '+n+' duel'+(n>1?'s':'')},
 {id:'passed',ic:'🏁',fam:'Rivals',n:'Overtaker',t:[1,3,5],v:()=>(S.passed||[]).length,d:n=>'Pass '+n+' city rival'+(n>1?'s':'')+' on the Rich List'},
 {id:'tko',ic:'🤝',fam:'Rivals',n:'Takeover artist',t:[1,3,5],v:()=>Math.max(S.stat.takeovers||0,(S.acq||[]).length),d:n=>'Buy out '+n+' rival'+(n>1?'s':'')},
 {id:'kind',ic:'💌',fam:'Buyers',n:'Big heart',t:[1,3,10],v:()=>S.stat.kind||0,d:n=>'Choose a family\'s letter over a bigger offer '+n+' time'+(n>1?'s':'')},
 {id:'bf',ic:'📣',fam:'Buyers',n:'Bidding wars',t:[1,5,20],v:()=>S.stat.bf||0,d:n=>'Call for best and final offers '+n+' time'+(n>1?'s':'')},
 {id:'rent',ic:'🔑',fam:'City',n:'Landlord',t:[3,15,40],v:()=>S.stat.rented||0,d:n=>'Rent out '+n+' homes'},
 {id:'revive',ic:'✨',fam:'City',n:'City reviver',t:[1,3,6],v:()=>NB.filter(n=>revLv(n.id)>=1).length,d:n=>'Spark a revival in '+n+' area'+(n>1?'s':'')},
 {id:'street',ic:'🏅',fam:'City',n:'Household name',t:[1,3,6],v:()=>NB.filter(n=>(S.inf[n.id]||0)>=25).length,d:n=>'Reach "Owns the street" in '+n+' area'+(n>1?'s':'')},
 {id:'built',ic:'🏗️',fam:'Building',n:'Builder',t:[1,5,15],v:()=>S.stat.built||0,d:n=>'Finish '+n+' building'+(n>1?'s':'')},
 {id:'lmk',ic:'🏆',fam:'Collecting',n:'Collector',t:[1,4,12],v:()=>Math.max(S.stat.lmk||0,(S.lmk||[]).length),d:n=>'Buy '+n+' landmark'+(n>1?'s':'')},
 {id:'sets',ic:'🌊',fam:'Collecting',n:'Set master',t:[1,2,3],v:()=>SETS.filter(setDone).length,d:n=>'Complete '+n+' landmark set'+(n>1?'s':'')},
 {id:'prom',ic:'🤝',fam:'Character',n:'Word of honour',t:[1,3,8],v:()=>S.stat.promKept||0,d:n=>'Keep '+n+' promise'+(n>1?'s':'')+' to a seller'},
 {id:'honest',ic:'😇',fam:'Character',n:'Clean hands',t:[1,2,4],v:()=>(S.stat.herRep||0)+(S.stat.sabNo||0),d:n=>'Report ruins or refuse sabotage '+n+' time'+(n>1?'s':'')},
 {id:'con',ic:'📋',fam:'Character',n:'Reliable',t:[10,40,100],v:()=>S.stat.con||0,d:n=>'Complete '+n+' contracts'},
 {id:'worth',ic:'💎',fam:'Empire',n:'Fortune',t:[1e6,1e7,1e8],v:()=>netWorth(),d:n=>'Reach a net worth of '+money(n),m:1},
 {id:'league',ic:'🌍',fam:'Empire',n:'Climber',t:[1,2,3],v:()=>lgI(),d:n=>'Reach the '+LG[n].n+' league'}];
const msTier=m=>(S.ms||{})[m.id]||0;
const deedsEarned=()=>MS.reduce((a,m)=>a+MD.slice(0,msTier(m)).reduce((x,y)=>x+y,0),0);
const deeds=()=>deedsEarned()-(S.deedsSpent||0);
function msCheck(){S.ms=S.ms||{};let first=!S.msInit;MS.forEach(m=>{let t=msTier(m);const v=m.v();while(t<3&&v>=m.t[t]){t++;S.ms[m.id]=t;if(!first)queue({k:'ms',id:m.id,tier:t})}});
 if(first){S.msInit=1;const e=deedsEarned();if(e)queue({k:'ms',retro:1,n:e})}}
function vMS(){const D=deeds();let fams=[...new Set(MS.map(m=>m.fam))];
 return `<div class="card"><div class="row"><h3 style="flex:1">🏅 Achievements</h3><span class="deed">📜 ${D}</span></div><p class="sub">Every medal pays Golden Deeds: 🥉 1, 🥈 2, 🥇 4. Deeds can only be earned here, and they unlock signature properties in the City tab.</p>
 ${fams.map(f=>`<div class="msf"><small class="sub">${f}</small>${MS.filter(m=>m.fam===f).map(m=>{const t=msTier(m),v=m.v(),nx=m.t[Math.min(t,2)],pr=t>=3?1:Math.min(1,v/nx);
  return `<div class="msr"><span class="mi">${m.ic}</span><div><b>${m.n}</b> <span class="medals">${[0,1,2].map(i=>`<i class="${i<t?'on':''}">${MI[i]}</i>`).join('')}</span><small>${t>=3?'All medals earned':esc(m.d(nx))+(m.m?'':' · '+Math.floor(Math.min(v,nx))+'/'+nx)}</small>${t<3?`<div class="bar"><i style="width:${pr*100}%;background:var(--tape)"></i></div>`:''}</div><b class="dr">${t<3?'+'+MD[t]+' 📜':'✓'}</b></div>`}).join('')}</div>`).join('')}</div>`}

/* ---------- signature properties (real-world clock) ---------- */
const SIG=[
 {k:'pier',ic:'🎡',n:'Seaside pier & fair',nb:'ocean',deeds:5,cost:3e6,hrs:1,yld:.09,sea:1,d:'A Ferris wheel, games and ice cream over the water.',perk:'Big summer income. Tourists lift Ocean Drive prices 5%.'},
 {k:'golf',ic:'⛳',n:'Private golf resort',nb:'hill',deeds:8,cost:8e6,hrs:3,yld:.06,d:'Eighteen perfect holes and a members-only clubhouse.',perk:'Buyers in Hillcrest offer 5% more for your houses.'},
 {k:'opera',ic:'🎭',n:'Grand opera house',nb:'old',deeds:12,cost:15e6,hrs:6,yld:.05,d:'Red velvet, gold balconies and sold-out premieres.',perk:'Your name grows in every area of the city.'},
 {k:'palace',ic:'🏛️',n:'Restored royal palace',nb:'hill',deeds:15,cost:25e6,hrs:10,yld:.07,d:'A crumbling palace brought back to its full glory.',perk:'Huge prestige income and the city\'s finest address.'},
 {k:'eco',ic:'🌿',n:'Eco-dome garden city',nb:'lake',deeds:20,cost:40e6,hrs:14,yld:.05,d:'Glass domes full of gardens, homes and clean air.',perk:'All your rentals earn 10% more.'},
 {k:'island',ic:'🏝️',n:'Five-star island resort',nb:'ocean',deeds:25,cost:60e6,hrs:18,yld:.1,d:'Private villas over the water, a short boat ride away.',perk:'The biggest income in the game.'},
 {k:'twin',ic:'🌉',n:'Twin sky towers',nb:'lake',deeds:35,cost:120e6,hrs:24,yld:.06,d:'Two towers joined by a glass bridge in the clouds.',perk:'The final trophy. Your name on the skyline forever.'}];
const gSG=k=>SIG.find(x=>x.k===k);
const sgS=k=>(S.sig||{})[k];
const sgCost=g=>r500(g.cost*S.mkt[g.nb]);
const sgVal=g=>r500(g.cost*1.6*S.mkt[g.nb]);
const sgDone=k=>sgS(k)&&sgS(k).st==='done';
function msLeft(ms){const m=Math.max(0,Math.round(ms/60000));if(m<60)return m+' min';const h=Math.floor(m/60),r=m%60;return h+' h'+(r?' '+r+' min':'')}
function sgStart(k){const g=gSG(k),c=sgCost(g);if(sgS(k))return;if(deeds()<g.deeds)return toast('You need '+g.deeds+' Golden Deeds. Earn them from achievements.');if(!unlockedNB().some(n=>n.id===g.nb))return toast('Unlock '+gNB(g.nb).n+' first.');if(S.cash<c)return toast('You need '+money(c,false)+' in cash.');
 S.cash-=c;S.deedsSpent=(S.deedsSpent||0)+g.deeds;S.sig=S.sig||{};S.sig[k]={st:'build',paid:c,start:Date.now(),end:Date.now()+g.hrs*3600e3};news(g.ic+' Work began on the '+g.n.toLowerCase()+'. Ready in '+msLeft(g.hrs*3600e3)+' of real time.');sfx('fanfare');confetti(80);save()}
function sgCheck(){let ch=0;SIG.forEach(g=>{const s=sgS(g.k);if(s&&s.st==='build'&&Date.now()>=s.end){s.st='done';s.wk=S.wk;ch=1;
  if(g.k==='pier')bump('ocean',1.05);if(g.k==='opera')unlockedNB().forEach(n=>S.inf[n.id]=(S.inf[n.id]||0)+5);
  paper('The '+g.n+' opens!','Crowds gather as the city\'s newest icon opens its doors.',g.perk,g.ic);queue({k:'sigdone',sk:g.k})}});if(ch)save()}
const sgInc=g=>{let v=sgVal(g)*g.yld/52;if(g.sea)v*=1+.5*Math.sin(2*Math.PI*(S.wk%52)/52);return Math.round(v)};
function sgTick(){sgCheck();SIG.forEach(g=>{if(sgDone(g.k)){const i=sgInc(g);S.cash+=i;const s=sgS(g.k);s.earned=(s.earned||0)+i}});
 if(sgDone('eco')){const b=Math.round(S.owned.filter(h=>h.state==='rent').reduce((a,h)=>a+h.rent,0)*.1);S.cash+=b}}
const sigVal=()=>SIG.reduce((a,g)=>{const s=sgS(g.k);return a+(!s?0:s.st==='done'?sgVal(g):s.paid*.9)},0);
const sigInc=()=>SIG.reduce((a,g)=>a+(sgDone(g.k)?sgInc(g):0),0);
function vSig(){const D=deeds();return `<div class="card sigc"><div class="row"><h3 style="flex:1">✨ Signature properties</h3><span class="deed">📜 ${D}</span></div><p class="sub">One of a kind. Each needs Golden Deeds from achievements, plus cash, and is built on the real-world clock, even while the game is closed.</p>
 <div class="sgg">${SIG.map(g=>{const s=sgS(g.k);const c=sgCost(g),ar=unlockedNB().some(n=>n.id===g.nb),st=!s?(D>=g.deeds?(!ar?'area':S.cash>=c?'ready':'cash'):'lock'):s.st;return `<button class="sgt ${st}" data-a="sig" data-v="${g.k}"><span class="e">${g.ic}</span><b>${g.n}</b><small>${st==='done'?'✅ Open':st==='build'?'🏗️ '+msLeft(s.end-Date.now())+' left':st==='ready'?'📜 '+g.deeds+' · ready to build':st==='area'?'🔒 Unlock '+gNB(g.nb).n:st==='cash'?'📜 ✓ · need '+money(c-S.cash)+' more':'📜 '+g.deeds+' deeds'}</small></button>`}).join('')}</div></div>`}
function shSig(s){const g=gSG(s.sk),x=sgS(g.k),D=deeds(),c=sgCost(g);
 let b=`<div class="row" style="justify-content:flex-end;margin-bottom:-34px;position:relative;z-index:2"><button class="x" data-a="close" aria-label="Close">✕</button></div><div class="center"><div class="sgbig">${g.ic}</div><small class="sub">Signature property · ${gNB(g.nb).n}</small><h2>${g.n}</h2><p class="sub">${g.d}</p></div><div class="note good">✨ ${g.perk}</div>`;
 if(x&&x.st==='done')return b+`<div class="card"><div class="kv"><span>Worth</span><b>${money(sgVal(g))}</b></div><div class="kv"><span>Income</span><b class="pos">${money(sgInc(g))}/week</b></div><div class="kv"><span>Earned so far</span><b class="pos">${money(x.earned||0)}</b></div></div><button class="btn" data-a="close">Back</button>`;
 if(x&&x.st==='build'){const tot=x.end-x.start,done=Math.min(1,(Date.now()-x.start)/tot);return b+`<div class="card"><h3>🏗️ Under construction</h3><div class="bar"><i style="width:${done*100}%;background:var(--tape)"></i></div><p class="sub">Ready in <b>${msLeft(x.end-Date.now())}</b> of real time. Work carries on even when the game is closed. Come back later!</p></div><button class="btn" data-a="close">Back</button>`}
 const ok=D>=g.deeds,cash=S.cash>=c,area=unlockedNB().some(n=>n.id===g.nb);
 return b+`<div class="card"><div class="kv"><span>Golden Deeds needed</span><b class="${ok?'pos':'neg'}">📜 ${g.deeds} (you have ${D})</b></div><div class="kv"><span>Cost</span><b class="${cash?'':'neg'}">${money(c)}</b></div><div class="kv"><span>Build time</span><b>⏱ ${g.hrs} hour${g.hrs>1?'s':''} of real time</b></div><div class="kv"><span>Worth when finished</span><b>${money(sgVal(g))}</b></div><div class="kv"><span>Income</span><b>about ${money(Math.round(sgVal(g)*g.yld/52))}/week</b></div></div>
 ${!ok?`<div class="note">Earn ${g.deeds-D} more Golden Deed${g.deeds-D>1?'s':''} from achievements in the Journal.</div>`:''}${!area?`<div class="note">Unlock ${gNB(g.nb).n} first.</div>`:''}${ok&&area&&!cash?`<div class="note">💰 You need <b>${money(c-S.cash)}</b> more cash. Sell a house or building, or borrow from the Bank in the Company tab.</div>`:''}
 <div class="btns"><button class="btn alt" data-a="close">Back</button><button class="btn go" data-a="sigbuild" data-v="${g.k}" ${ok&&cash&&area?'':'disabled'} style="flex:2">Build it · 📜 ${g.deeds} + ${money(c)}</button></div>`}
function shSigDone(s){const g=gSG(s.sk);return `<div class="center"><div class="sgbig">${g.ic}</div><small class="sub">Grand opening</small><h2>The ${g.n} is open!</h2><p class="sub">${g.perk}</p><div class="big pos">${money(sgVal(g),false)}</div><small class="sub">added to your empire</small></div><button class="btn go" data-a="close">Wonderful</button>`}
function sgClick(a,v){if(a==='sig'){openSheet({k:'sig',sk:v});return 1}if(a==='sigbuild'){sgStart(v);renderSheet();render();return 1}return 0}
/* banners for medals */
BANNER.push('ms');const _bText=bText;bText=function(x){if(x.k==='ms'){if(x.retro)return ['📜','Golden Deeds for your achievements!','You earned '+x.n+' deeds from medals you already won. See the Journal.'];const m=MS.find(q=>q.id===x.id);return [MI[x.tier-1],MT[x.tier-1]+' medal: '+m.n,'+'+MD[x.tier-1]+' Golden Deed'+(MD[x.tier-1]>1?'s':'')+' 📜']}return _bText(x)};
const _bannerTap=bannerTap;bannerTap=function(){if(bOn&&bOn.k==='ms'){clearTimeout(bT);$('bn').classList.remove('on');bOn=null;BQ=[];UI.tab='jr';render();scrollTo(0,0);return}_bannerTap()};

function sigPins(nb){return SIG.filter(g=>g.nb===nb&&sgS(g.k)).map((g,i)=>{const [px,py]=spot(nb,g.k.length*77+i*29+5);return `<text x="${px}" y="${py+6}" text-anchor="middle" font-size="${sgDone(g.k)?18:13}" opacity="${sgDone(g.k)?1:.55}">${g.ic}</text>`}).join('')}

/* v3.3.2: signature properties also live in the Portfolio, and you hear when one becomes possible */
function vSigMine(){const L=SIG.filter(g=>sgS(g.k));if(!L.length)return '';
 return `<div class="card sigc"><h3>✨ Your signature properties</h3>${L.map(g=>{const s=sgS(g.k),done=s.st==='done',pc=done?100:Math.round(Math.min(1,(Date.now()-s.start)/(s.end-s.start))*100);
  return `<button class="cityrow" data-a="sig" data-v="${g.k}"><span style="font-size:26px">${g.ic}</span><div style="flex:1;text-align:left"><b>${esc(g.n)}</b><small>${gNB(g.nb).n} · ${done?'Earning '+money(sgInc(g))+'/week':'🏗️ '+pc+'% built · '+msLeft(s.end-Date.now())+' left'}</small>${done?'':`<div class="bar" style="margin-top:6px"><i style="width:${pc}%;background:var(--tape)"></i></div>`}</div><div style="text-align:right"><small>${done?'Worth':'When done'}</small><b>${money(sgVal(g))}</b></div></button>`}).join('')}</div>`}
const _vMineSg=vMine;vMine=function(){return _vMineSg()+vSigMine()};
const _sgTickH=sgTick;sgTick=function(){_sgTickH();S.sgHint=S.sgHint||{};const D=deeds(),g=SIG.find(x=>!sgS(x.k)&&!S.sgHint[x.k]&&D>=x.deeds);if(g){S.sgHint[g.k]=1;const t='✨ You have enough Golden Deeds for the '+g.n+'. Build it from the City tab.';news(t);try{toast(t)}catch(_){}}};
