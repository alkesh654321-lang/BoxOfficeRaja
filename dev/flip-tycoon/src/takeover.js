/* =====================================================================
   v2.9.1 REAL TAKEOVERS
   Buying out a rival hands you their whole company: houses, buildings
   (with their crews), cash, landmarks and loans.
   Rivals bought before this version are transferred on first load.
   ===================================================================== */
function xferHouse(h){const st=h.st;
 if(st==='reno'&&h.P){Object.entries(h.P).forEach(([k,l])=>{h.c[k]=l===0?Math.max(h.c[k],77):l===2?100:95;if(l)h.q[k]=Math.max(h.q[k],l)});(h.iss||[]).forEach(i=>i.fixed=1)}
 const tv=trueValue(h);Object.assign(h,{paid:r500(tv),spent:0,held:0,bought:S.wk,before:{c:{...h.c},q:{...h.q}},offers:[],tasks:[],plan:{},views:[],loan:h.loan||0});
 if(st==='rent'){h.state='rent';h.rent=rentFor(h);h.rented=S.wk}else{h.state='own';if(st==='sale'||st==='reno')h.renoDone=1}
 ['st','P','ow','ls','left','price','rcost','bw','earned','rv','fire','gone'].forEach(k=>delete h[k]);S.owned.push(h);return st==='rent'?'rent':h.renoDone?'ready':'raw'}
function xferBld(b){const T=gBT(b.t);if(!T)return null;const n=gNB(b.nb),lot=Math.max(4000,Math.round(b.cost/(n.ppsf*T.cr)/T.far));
 const d={id:nid(),nb:b.nb,lot,addr:b.addr||addr(),seed:b.seed||ri(1,9999),land:r500(b.cost*.12),m0:S.mkt[b.nb],spent:r500(b.paid||b.cost),loan:b.loan||0,held:0,t:b.t,ql:0,ab:0,bought:S.wk};
 if(b.st==='build')Object.assign(d,{state:'build',cost:b.cost,paid:b.paid,wk:b.wk,prog:b.prog,pause:0});else{Object.assign(d,{state:'done',cost:b.cost,paid:b.cost});devOffers(d)}
 S.dev.push(d);return d.state}
function xferCompany(id){const x=agInit(rvState(id)),r=gRV(id),w0=netWorth(),out={who:r.n,e:r.e,col:r.col,rent:0,ready:0,raw:0,build:0,done:0,cash:Math.round(x.cash||0),debt:Math.round(x.debt||0),lmk:[]};
 (x.props||[]).forEach(h=>{out[xferHouse(h)]++});
 (x.blds||[]).forEach(b=>{const s=xferBld(b);if(s)out[s==='build'?'build':'done']++});
 if(out.build)S.crews+=Math.min(2,out.build);
 S.cash+=out.cash;S.debt+=out.debt;
 Object.entries(S.lmkHeld||{}).forEach(([k,h])=>{if(h.rv===id){const L=gLM(k),p=lmkPrice(L);S.lmk=S.lmk||[];S.lmk.push({k,paid:p,v:p,wk:S.wk});delete S.lmkHeld[k];out.lmk.push(L.ic+' '+L.n)}});
 x.pins.forEach(p=>p.mine=1);Object.assign(x,{cash:0,debt:0,props:[],blds:[],w:0,wLast:0});
 const a=S.acq.find(q=>q.id===id);if(a){a.val=0;a.inc=0;a.xfer=1}
 out.gain=Math.round(netWorth()-w0);return out}
buyout=function(id){const x=rvState(id),r=gRV(id),c=buyoutCost(x);if(!canBuyout(x))return toast('You need twice their net worth first.');if(S.cash<c)return toast('You need '+money(c)+' in cash.');
 const nw0=netWorth();S.cash-=c;S.acq.push({id,val:0,inc:0,wk:S.wk,xfer:1});const out=xferCompany(id);out.price=c;out.worth=out.gain;out.gain=Math.round(netWorth()-nw0);S.stat.takeovers=(S.stat.takeovers||0)+1;
 news(r.e+' You bought out '+r.n+'. Their whole company is now yours.');sfx('fanfare');confetti(140);queue({k:'takeover',o:out});save()};
function retroXfer(){(S.acq||[]).filter(a=>!a.xfer).forEach(a=>{const x=rvState(a.id);if(!x){a.xfer=1;return}const out=xferCompany(a.id);out.retro=1;queue({k:'takeover',o:out})})}
function shTakeover(s){const o=s.o,L=[];
 if(o.rent)L.push(['🔑',o.rent+' rented house'+(o.rent>1?'s':''),'Tenants keep paying, now to you.']);
 if(o.ready)L.push(['🏷️',o.ready+' renovated house'+(o.ready>1?'s':''),'Ready to sell or rent.']);
 if(o.raw)L.push(['🏚️',o.raw+' house'+(o.raw>1?'s':'')+' to fix up','Plan the work in Portfolio.']);
 if(o.build)L.push(['🏗️',o.build+' building site'+(o.build>1?'s':''),'Work carries on. Their crews joined yours.']);
 if(o.done)L.push(['🏢',o.done+' finished building'+(o.done>1?'s':''),'Sell or keep for income.']);
 if(o.lmk.length)L.push(['🏆','Landmark'+(o.lmk.length>1?'s':'')+': '+o.lmk.join(', '),'Added to your collection.']);
 L.push(['💵','Their cash: '+money(o.cash),'Added to your bank balance.']);if(o.debt)L.push(['🏦','Their loans: '+money(o.debt),'Now part of your loans.']);
 return `<div class="center"><div class="rava" style="background:${o.col}">${o.e}</div><small class="sub">${o.retro?'Paperwork complete':'Takeover complete'}</small><h2>${esc(o.who)}'s company is yours</h2>${o.retro?'<p class="sub">Your earlier buyout is now fully settled. Everything they owned has been handed over.</p>':''}</div>
 <div class="card">${L.map(x=>`<div class="vw"><span>${x[0]}</span><small><b>${esc(x[1])}</b><br>${esc(x[2])}</small></div>`).join('')}</div>
 <div class="card center"><small class="sub">Your net worth ${o.gain>=0?'grew by':'changed by'}</small><div class="big ${o.gain>=0?'pos':'neg'}">${o.gain>=0?'+':''}${money(o.gain,false)}</div>${o.price?`<small class="sub">You paid ${money(o.price)} for a company worth about ${money(o.worth)}.</small>`:''}</div>
 <div class="btns"><button class="btn alt" data-a="close">Done</button><button class="btn go" data-a="tvmine">See my new properties</button></div>`}
function tvClick(a){if(a==='tvmine'){UI.sheet=null;UI.tab='mine';renderSheet();render();scrollTo(0,0);nextQueue();return 1}return 0}

/* ---------- repair houses whose colours were lost (v2.9.2) ---------- */
const okCol=v=>typeof v==='string'&&/^#[0-9a-f]{6}$/i.test(v);
function fixHouseCols(h){if(!h)return;if(!okCol(h.rc))h.rc=pick(ROOFC);if(!okCol(h.col))h.col=pick(COLORS);if(!okCol(h.trim))h.trim=pick(TRIM)}
function repairAll(){(S.owned||[]).forEach(fixHouseCols);(S.market||[]).forEach(fixHouseCols);(S.rv||[]).forEach(x=>(x.props||[]).forEach(fixHouseCols));(S.gal||[]).forEach(fixHouseCols)}
const _houseSVG=houseSVG;houseSVG=function(h,o){fixHouseCols(h);return _houseSVG(h,o)};
