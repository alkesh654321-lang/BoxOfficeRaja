/* =====================================================================
   v2.5 INDEPENDENT RIVALS
   Every rival runs a real business with the same rules as the player:
   cash, loans, real houses (bought, renovated, sold, rented), buildings,
   area learning, outbidding each other, auctions, bankruptcy.
   Net worth is no longer a formula: it is what they own minus what they owe.
   ===================================================================== */
const AGS={twins:'wreck',brenda:'wreck',dana:'land',ingrid:'land',sophie:'design',marcus:'design',vic:'lux',cast:'lux',rick:'tycoon',kenji:'tycoon'};
const STYLE_TXT={wreck:'Buys the cheapest wrecks, fixes the basics fast, sells quickly.',land:'Keeps most houses as rentals and sells only when prices are high.',design:'Full remodels with style. Fewer deals, bigger margins.',lux:'Luxury finishes in the richest areas. Keeps the best ones.',tycoon:'Big flips and bigger buildings. Borrows hard, thinks big.'};
const THR={wreck:.11,land:.07,design:.14,lux:.13,tycoon:.12};
const SKILL={1:.97,2:.98,3:1,4:1.01,5:1.02};
const agStyle=id=>AGS[id]||'design';

function agInit(x){if(x.cash!==undefined)return x;const r=gRV(x.id);Object.assign(x,{cash:x.w||r.w0,debt:0,props:[],blds:[],profit:0,sold:0,score:{},log:[],w4:x.w||r.w0,wLast:x.w||r.w0});return x}
function agLog(x,t){x.log.unshift({t,wk:S.wk});x.log=x.log.slice(0,8)}
function agCrews(x){const r=gRV(x.id);return Math.min(r.tier+1,1+Math.floor(Math.log2(Math.max(1,x.w/r.w0)))+(r.tier>=3?1:0))}
const agBusy=x=>x.props.filter(h=>h.st==='reno').length;
function agAreas(x){const r=gRV(x.id);let L=NB.filter(n=>rvFits(r,n.id));if(!L.length)L=NB;return L}
function agPickArea(x){const L=agAreas(x).filter(n=>n.ppsf*1800*S.mkt[n.id]<x.w*.7+x.cash);const P=L.length?L:[agAreas(x)[0]];const wts=P.map(n=>Math.max(.15,1+(x.score[n.id]||0)*4));let t=wts.reduce((a,b)=>a+b,0)*R();for(let i=0;i<P.length;i++){t-=wts[i];if(t<=0)return P[i].id}return P[0].id}

/* ---------- renovation plans by style ---------- */
const baseCost=(h,k,l)=>taskCost(h,k,l)/Math.max(.5,1-.05*st('fore'));
function agPlan(x,h){const s=agStyle(x.id),n=gNB(h.nb),P={};COMP.forEach(c=>{const v=h.c[c.k];
 if(s==='wreck'){if(v<35&&!NOLUX.includes(c.k)&&['kitchen','bath'].includes(c.k))P[c.k]=1;else if(v<62)P[c.k]=0}
 else if(s==='land'){if(['kitchen','bath'].includes(c.k)&&v<70)P[c.k]=1;else if(v<60)P[c.k]=0}
 else if(s==='design'){if(['kitchen','bath','floors','paint','garden'].includes(c.k))P[c.k]=n.lux>=1&&['kitchen','bath'].includes(c.k)?2:1;else if(v<65)P[c.k]=0}
 else if(s==='lux'){if(!NOLUX.includes(c.k)&&n.lux>=.8)P[c.k]=2;else if(v<75)P[c.k]=NOLUX.includes(c.k)?1:1}
 else{if(v<75)P[c.k]=NOLUX.includes(c.k)||n.lux<1?1:(['kitchen','bath'].includes(c.k)?2:1)}});
 Object.keys(P).forEach(k=>{if(!planOK(h,k,P[k]))delete P[k]});return P}
function agApply(h,P){const y={...h,c:{...h.c},q:{...h.q},iss:h.iss.map(i=>({...i}))};Object.entries(P).forEach(([k,l])=>{y.c[k]=l===0?Math.max(y.c[k],77):l===2?100:95;if(l)y.q[k]=Math.max(y.q[k],l);y.iss.forEach(i=>{if(i.c===k)i.fixed=1})});return y}
function agEval(x,h,price){const P=agPlan(x,h),cost=Object.entries(P).reduce((a,[k,l])=>a+baseCost(h,k,l),0),after=value(agApply(h,P))*SKILL[gRV(x.id).tier],cl=closing(price),wks=Math.max(1,Math.ceil(Object.values(P).reduce((a,l)=>a+taskWk(l),0)*sizeF(h)));
 const hold=after*.00035*(wks+4)+price*.6*(S.rate+.01)/52*(wks+4);const ret=agStyle(x.id)==='land'?after*.0052*.3:0;const pr=after*.95-price-cl-cost-hold+ret;return {P,cost,after,pr,roi:pr/(price+cost),wks}}
const PCAP={1:450000,2:1300000,3:3200000,4:9000000,5:1e12};
function agCanPay(x,price,cost){return x.cash+price*.65>=price+closing(price)+cost*1.05&&price<=Math.max(x.w,x.cash)*.75&&price<=PCAP[gRV(x.id).tier]}

/* ---------- transactions ---------- */
function agTake(x,h,price,how){const cl=closing(price),e=agEval(x,h,price),need=price+cl+e.cost,loan=Math.max(0,Math.min(price*.65,need-x.cash+price*.02));if(x.cash+loan<need)return 0;
 x.cash+=loan-price-cl;x.debt+=loan;h.loan=loan;h.paid=price;h.spent=cl;h.st='buy';h.P=e.P;h.rcost=e.cost;h.ow=x.id;h.bw=S.wk;delete h.rv;delete h.tip;
 x.props.push(h);x.buys++;if(how!==undefined)x.mb=(x.mb||0)+1;agLog(x,'Bought '+h.addr+' ('+gNB(h.nb).n+') for '+money(price)+(how?' '+how:''));return 1}
function agStartReno(x,h){const c=Object.entries(h.P||{}).reduce((a,[k,l])=>a+baseCost(h,k,l),0);if(x.cash<c){const b=Math.min(c-x.cash+1000,Math.max(0,agValue(x)*.6-x.debt));x.cash+=b;x.debt+=b;h.loan=(h.loan||0)+b}
 if(x.cash<c)return;x.cash-=c;h.spent+=c;h.st='reno';h.left=Math.max(1,Math.ceil(Object.values(h.P||{}).reduce((a,l)=>a+taskWk(l),0)*sizeF(h)))}
function agFinish(x,h){Object.entries(h.P||{}).forEach(([k,l])=>{h.c[k]=l===0?Math.max(h.c[k],ri(74,80)):l===2?100:ri(92,97);if(l)h.q[k]=Math.max(h.q[k],l)});
 h.iss.forEach(i=>{if(!i.fixed){i.fixed=1;const ex=r500(i.cost*gNB(h.nb).ppsf*h.sq*.5);x.cash-=ex;h.spent+=ex}});
 const s=agStyle(x.id),keep=s==='land'?.7:s==='lux'?.25:s==='tycoon'?.1:0;if(R()<keep){h.st='rent';h.rent=Math.round(trueValue(h)*.0052/4.33)}else{h.st='sale';h.price=r500(trueValue(h)*(1.01+R()*.04));h.ls=S.wk}}
function agSell(x,h,amt){const fee=r500(amt*.05);x.cash+=amt-fee-(h.loan||0);x.debt=Math.max(0,x.debt-(h.loan||0));const pr=amt-fee-h.paid-h.spent-(h.held||0)+(h.earned||0);x.profit+=pr;x.sold++;
 const roi=pr/Math.max(1,h.paid+h.spent);x.score[h.nb]=(x.score[h.nb]||0)*.7+roi*.3;x.props=x.props.filter(q=>q!==h);agLog(x,'Sold '+h.addr+' for '+money(amt)+' ('+(pr>=0?'+':'')+money(pr)+')')}
function agValue(x){return x.props.reduce((a,h)=>a+(h.st==='buy'||h.st==='reno'?h.paid+h.spent*.7:trueValue(h)),0)+x.blds.reduce((a,b)=>a+(b.st==='build'?b.paid*.85:b.val),0)}

/* ---------- buildings ---------- */
const AGBT={wreck:['home'],land:['apt','home'],design:['apt','villa'],lux:['villa','hotel','tower'],tycoon:['office','tower','mall','hotel']};
function agBuild(x){const s=agStyle(x.id),r=gRV(x.id);if(x.blds.some(b=>b.st==='build')||x.w<1.2e6||R()>.035*(s==='tycoon'?2:s==='lux'?1.4:.8))return;
 const nb=agPickArea(x),t=pick(AGBT[s]),cost=r500(Math.min(x.w*.35,x.cash*2.8,PCAP[r.tier]*3));if(cost<400000)return;const dep=cost*.25;if(x.cash<dep)return;
 x.cash-=dep;x.blds.push({t,nb,cost,paid:dep,wk:gBT(t).wk,prog:0,st:'build',val:0,seed:ri(1,9999),addr:addr()});agLog(x,'Broke ground on a '+gBT(t).n.toLowerCase()+' in '+gNB(nb).n);
 if(R()<.5||x.id===S.nem)news(r.e+' '+r.n+' broke ground on a '+gBT(t).n.toLowerCase()+' in '+gNB(nb).n+'.')}
function agBldTick(x,b){const r=gRV(x.id);
 if(b.st==='build'){const left=Math.max(1,b.wk-b.prog),bill=(b.cost-b.paid)/left,own=bill*.4;if(x.cash<own){b.pz=1;return}b.pz=0;x.cash-=own;x.debt+=bill-own;b.loan=(b.loan||0)+bill-own;b.paid+=bill;b.prog++;
  if(b.prog>=b.wk){b.st='done';b.val=r500(b.cost*(1.22+R()*.14)*supMul(b.nb)*SKILL[r.tier]);S.bh=(S.bh||[]).filter(q=>S.wk-q.wk<52);S.bh.push({nb:b.nb,wk:S.wk});bump(b.nb,1+LIFT[b.t]*.6);
   news(r.e+' '+r.n+' finished a '+gBT(b.t).n.toLowerCase()+' in '+gNB(b.nb).n+'. Prices there tick up.');agLog(x,'Finished a '+gBT(b.t).n.toLowerCase()+' in '+gNB(b.nb).n)}}
 else if(b.st==='done'){if(R()<(agStyle(x.id)==='tycoon'?.12:.06)){const amt=r500(b.val*(.95+R()*.08));x.cash+=amt*.98-(b.loan||0);x.debt=Math.max(0,x.debt-(b.loan||0));x.profit+=amt*.98-b.cost;x.blds=x.blds.filter(q=>q!==b);agLog(x,'Sold a '+gBT(b.t).n.toLowerCase()+' for '+money(amt))}
  else x.cash+=b.val*.05/52}}

/* ---------- bankruptcy ---------- */
function agBust(x){const r=gRV(x.id),assets=agValue(x);if(!(x.cash<-Math.max(50000,assets*.12)&&x.debt>assets*.75))return;
 const L=x.props.slice(0,4);L.forEach(h=>{const v=trueValue(h);Object.assign(h,{st:undefined,ow:undefined,ask:r500(v*.74),mot:1,fire:x.id,list:S.wk,loan:0,offers:[],tries:0});delete h.P;delete h.counter;h.seller=r.n;h.why='Fire sale. The bank wants its money.';S.market.push(h)});
 Object.assign(x,{cash:r.w0*.35,debt:0,props:[],blds:[],bust:(x.bust||0)+1});agLog(x,'Went bankrupt and started over');
 paper(r.n+' goes bust!','The '+r.st.toLowerCase()+' borrowed too much and the banks called in the loans.',L.length?L.length+' fire-sale houses just hit the Market at about 26% off.':'Their empire is gone. They\'re starting again from scratch.',r.e);if(S.duel&&S.duel.rv===x.id){S.duel=null;news('⚔️ Your duel is cancelled. Hard to bet against someone who is broke.')}}

/* ---------- the weekly brain ---------- */
function agTick(x){const r=gRV(x.id),s=agStyle(x.id);agInit(x);
 x.cash+=(x.w-(x.wLast||x.w));
 x.cash-=Math.round(x.debt*(S.rate+.01)/52);
 const life=Math.round(Math.max(0,x.w)*.02*Math.pow(Math.max(0,x.w)/r.cap,2));if(x.cash>life){x.cash-=life;x.spent2=(x.spent2||0)+life;if(life>40000&&R()<.012)news(r.e+' '+r.n+' just bought '+pick(['a yacht','a private jet','a vineyard in France','a racehorse','a ski chalet','a sports team'])+'. Rich people things.')}
 x.props.slice().forEach(h=>{
  if(h.st==='buy'){agStartReno(x,h)}
  else if(h.st==='reno'){h.left--;if(h.left<=0)agFinish(x,h)}
  else if(h.st==='sale'){const v=trueValue(h),p=clamp(.28*gNB(h.nb).dem*Math.sqrt(S.mkt[h.nb])+(1.03-h.price/v)*2-satur(h.nb)*.5,.05,.7);if(R()<p)agSell(x,h,r500(Math.min(h.price,v*(.95+R()*.08))));else if(S.wk-h.ls>5){h.price=r500(h.price*.97);h.ls=S.wk}}
  else if(h.st==='rent'){x.cash+=h.rent;h.earned=(h.earned||0)+h.rent;if((S.mkt[h.nb]>1.1&&R()<.06)||(x.cash<0&&R()<.3)){h.st='sale';h.price=r500(trueValue(h)*1.02);h.ls=S.wk}}
  if(h.st!=='rent'&&h.st!=='buy'){const c=Math.round(trueValue(h)*.00035);x.cash-=c;h.held=(h.held||0)+c}});
 x.blds.slice().forEach(b=>agBldTick(x,b));
 // off-market scouting: one look per week if a crew is free
 if(agBusy(x)<agCrews(x)&&x.props.filter(h=>h.st==='buy').length===0&&S.wk>=2){let best=null;for(let i=0;i<2;i++){const h=genHouse(agPickArea(x),{wreck:s==='wreck'&&R()<.6});delete h.rv;const price=r500(h.ask*(.9+R()*.05)),e=agEval(x,h,price);if(agCanPay(x,price,e.cost)&&(!best||e.roi>best.e.roi))best={h,price,e}}
  if(best&&best.e.roi>THR[s])agTake(x,best.h,best.price)}
 agBuild(x);agBust(x);
 x.w=Math.round(x.cash-x.debt+agValue(x));x.wLast=x.w;if(S.wk%4===0)x.w4=x.w;
 x.pins=x.props.filter(h=>h.st!=='sale').slice(0,6).map(h=>({nb:h.nb,s:h.seed,b:0})).concat(x.blds.map(b=>({nb:b.nb,s:b.seed,b:1})))}
function agWants(x,h){const s=agStyle(x.id),price=r500(Math.min(h.ask,sellerFloor(h)+h.ask*(.015+R()*.04))),e=agEval(x,h,price);return agCanPay(x,price,e.cost)&&e.roi>THR[s]*.8?price:0}

/* ---------- replaces the old formula-driven rivalsTick ---------- */
rivalsTick=function(){if(RIVALS.length!==S.rv.length||RIVALS.some((r,i)=>!r||r.id!==S.rv[i].id))syncWorld();S.market.forEach(h=>{if(h.rv&&!rvState(h.rv))delete h.rv});
 const act=S.rv.filter(x=>!S.acq.some(a=>a.id===x.id));act.forEach(agTick);
 if(S.wk<4)return;
 S.market.forEach(h=>{if(h.tip)return;
  if(h.auc){if(S.wk-h.list>=4){const c=act.filter(x=>rvFits(gRV(x.id),h.nb)).map(x=>({x,p:agWants(x,{...h,ask:r500(trueValue(h)*.82)})})).filter(o=>o.p).sort((a,b)=>b.p-a.p);if(c.length){const o=c[0],r=gRV(o.x.id),pr=r500(Math.max(h.ask,trueValue(h)*(.68+R()*.1)));if(agTake(o.x,h,pr,'at auction')){h.gone=1;if(h.seen||R()<.4)news('🔨 '+r.e+' '+r.n+' won the auction for '+h.addr+' at '+money(pr)+'.')}}}return}
  if(h.rv){if(S.wk>h.rvWk&&R()<.5){const x=rvState(h.rv),r=gRV(h.rv),c2=act.filter(o=>o.id!==x.id&&rvFits(gRV(o.id),h.nb)&&R()<.25&&agWants(o,h));let buyer=x,price=h.rvAmt;
    if(c2.length){const o=c2[0],ro=gRV(o.id),bid=r500(price*1.04);if(o.cash>x.cash&&R()<.5){buyer=o;price=bid;news(ro.e+' '+ro.n+' outbid '+r.n+' for '+h.addr+'.')}}
    const was=h.seen,a=h.addr,nb=h.nb;if(agTake(buyer,h,price,'')){h.gone=1;const rb=gRV(buyer.id);news(rb.e+' '+rb.n+' bought '+a+' for '+money(price)+'.');if(was)queue({k:'lost',rv:rb.id,addr:a,amt:price,nb})}else delete h.rv}}
  else if(R()<rvInterest(h)){const c=RVA().filter(r=>rvFits(r,h.nb));if(c.length){const r=pickRival(c,h),x=rvState(r.id),p=x&&agWants(x,h);if(p){h.rv=r.id;h.rvWk=S.wk;h.rvAmt=p}}}});
 S.market=S.market.filter(h=>!h.gone)};

/* rival listings compete with yours */
const _satur=satur;satur=function(nb){const n=S.rv.reduce((a,x)=>a+(x.props||[]).filter(h=>h.nb===nb&&h.st==='sale').length,0);return _satur(nb)+Math.max(0,n-1)*.03};
const rvListings=nb=>S.rv.reduce((a,x)=>a+(x.props||[]).filter(h=>h.nb===nb&&h.st==='sale').length,0);

/* ---------- rival profile with real books ---------- */
shRival=function(s){const r=gRV(s.id),x=agInit(rvState(s.id)),me=netWorth(),pct=Math.round(me/(me+Math.max(1,x.w))*100),st2=agStyle(x.id),P=x.props||[],cnt=k=>P.filter(h=>h.st===k).length;
 const best=Object.entries(x.score||{}).sort((a,b)=>b[1]-a[1])[0],tr=x.w>=(x.w4||x.w)?'▲':'▼';
 return head(r.e+' '+esc(r.n),r.st)+`<div class="card center"><div class="rava" style="background:${r.col}">${r.e}</div><p class="sub">${esc(r.d)}</p><p><i>${esc(pick(r.say))}</i></p></div>
 <div class="card"><div class="kv"><span>Net worth</span><b>${money(x.w)} <small class="${tr==='▲'?'pos':'neg'}">${tr}</small></b></div><div class="kv"><span>Cash</span><b>${money(x.cash)}</b></div><div class="kv"><span>Loans</span><b class="${x.debt>x.w*.6?'neg':''}">${money(x.debt)}</b></div><div class="kv"><span>Profit so far</span><b class="${x.profit>=0?'pos':'neg'}">${money(x.profit||0)}</b></div>
 <div class="kv"><span>Houses</span><b>${P.length} (${cnt('reno')} renovating, ${cnt('sale')} for sale, ${cnt('rent')} rented)</b></div><div class="kv"><span>Buildings</span><b>${(x.blds||[]).length}</b></div>${best?`<div class="kv"><span>Best area for them</span><b>${gNB(best[0]).n}</b></div>`:''}${x.bust?`<div class="kv"><span>Times gone bust</span><b class="neg">${x.bust}</b></div>`:''}
 <div class="kv"><span>How they feel about you</span><b>${x.id===S.nem?'😈 ':''}${heatLv(x.id)}</b></div><p class="sub">🧠 ${STYLE_TXT[st2]}</p>
 <small class="sub">You vs ${esc(r.n.split(' ').slice(-1)[0])}</small><div class="vs"><i style="width:${pct}%"></i></div><div class="row"><small style="flex:1">You ${money(me)}</small><small>${money(x.w)}</small></div></div>
 ${(x.log||[]).length?`<div class="card"><h3>Recent moves</h3>${x.log.slice(0,6).map(l=>`<div class="kv"><span>${esc(l.t)}</span><small class="sub">wk ${l.wk}</small></div>`).join('')}</div>`:''}
 ${S.lv>=4?(canBuyout(x)?`<div class="card"><h3>🤝 Buy them out</h3><p class="sub">You're more than twice as rich. Buy their company for ${money(buyoutCost(x))}. They leave the Rich List, and <b>everything they own becomes yours</b>: ${(x.props||[]).length} houses, ${(x.blds||[]).length} buildings, their cash and their loans. Their company is worth about ${money(x.w)}.</p><button class="btn go" data-a="buyout" data-v="${x.id}" ${S.cash<buyoutCost(x)?'disabled':''}>Buy ${esc(r.n.split(' ').slice(-1)[0])} out</button></div>`:`<p class="sub center">Become twice as rich as ${esc(sh1(r))} and you can buy them out.</p>`):''}<button class="btn" data-a="close">Back</button>`};
