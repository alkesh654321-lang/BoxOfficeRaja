/* ===== v3.3 City ladder, moving money, rent sharing, hot market =====
   Each new city (from a legacy) is a bigger, pricier place. Inside one city the balance is unchanged:
   every price, cost, rent and profit is shown x K (the city's price level). Money moving between
   cities keeps its dollar value, so old money buys less in a pricier city. */
const TIER=[{n:'Town',k:1,ic:'🏘️'},{n:'City',k:3,ic:'🏙️'},{n:'Big city',k:10,ic:'🌆'},{n:'Metropolis',k:30,ic:'🌃'},{n:'Global city',k:100,ic:'🌍'}];
const cityT=s=>TIER[Math.min(TIER.length-1,(s||S).tier||0)];
const cityK=s=>cityT(s).k;
const _moneyE=money;money=function(v,sh){return _moneyE(v*cityK(),sh)};
/* ---- the ladder: a legacy moves you one step up ---- */
const _startLegacyE=startLegacy;startLegacy=function(){const t=S.tier||0;_startLegacyE();S.tier=Math.min(TIER.length-1,t+1);save()};
const _shLegAskE=shLegAsk;shLegAsk=function(){const t=Math.min(TIER.length-1,(S.tier||0)+1),T=TIER[t];
 return _shLegAskE().replace('</p></div><div class="btns">',`</p><p class="sub">${T.ic} Your next home is a <b>${T.n.toLowerCase()}</b>. Prices there are <b>${T.k/cityK()}× higher</b> than here, and so are rents and profits. Bring money with you from <b>Company → Your cities</b>.</p></div><div class="btns">`)};
/* ---- rent sharing: old cities send 25% of their weekly rent ---- */
const SHARE=.25;
const _cityCardE=cityCard;cityCard=function(s,data){const c=_cityCardE(s,data);c.inc=Math.max(0,Math.round(_weeklyIncomeE()));c.k=cityK(s);c.cash=Math.round(s.cash);c.nwd=Math.round(netWorth()*cityK(s));return c};
const shareIn=()=>citiesGet().reduce((a,c)=>a+(c.inc||0)*SHARE*(c.k||1)/cityK(),0);
const _weeklyIncomeE=weeklyIncome;weeklyIncome=function(){return _weeklyIncomeE()+(S.shareOff?0:shareIn())};
const _nextWeekE=nextWeek;nextWeek=function(){_nextWeekE();const x=Math.round(shareIn());if(x>0){S.cash+=x;S.stat.shareIn=(S.stat.shareIn||0)+x}};
/* ---- moving money from an old city ---- */
const TAX=.3;
function xferDeals(){return (S.flips||0)+(S.stat.built||0)}
function xferCap(){return 40000*(1+Math.min(12,xferDeals()))}          // tax-free per game year, in this city's money
function xferUsed(){const y=Math.floor((S.wk-1)/52);if(!S.xfer||S.xfer.y!==y)S.xfer={y,free:0,tax:0};return S.xfer}
function xferAvail(c){return Math.max(0,Math.floor((c.cash||0)*(c.k||1)/cityK()))}   // old city's cash, in this city's money
function xferMove(id,band){const L=citiesGet(),c=L.find(x=>x.id===id);if(!c||(c.k||1)>=cityK())return toast('Money can only come from a smaller, earlier city.');const u=xferUsed(),cap=xferCap();
 const room=band==='free'?cap-u.free:cap*3-u.tax,amt=r500(Math.min(room,xferAvail(c)));if(amt<=0)return toast(band==='free'?'Tax-free limit used for this year.':'Limit for this year reached.');
 let s;try{s=JSON.parse(c.data)}catch(_){return}const takeOld=Math.ceil(amt*cityK()/(c.k||1));if(s.cash<takeOld)return toast('Not enough cash in '+c.n+'.');
 s.cash-=takeOld;c.cash=Math.round(s.cash);c.data=JSON.stringify(s);if(!citiesPut(L))return;
 const got=band==='free'?amt:Math.round(amt*(1-TAX));S.cash+=got;if(band==='free')u.free+=amt;else u.tax+=amt;S.stat.moved=(S.stat.moved||0)+got;
 news('🏦 You moved '+money(got)+' from '+c.n+(band==='free'?'.':' after '+money(amt-got)+' tax.'));save();sfx('cash');renderSheet();render();toast('🏦 '+money(got)+' arrived from '+c.n+'.')}
/* Money can only come from a SMALLER city (a legacy passed on the ladder), never from a restart at the same level. */
function xferSrc(){return citiesGet().filter(c=>(c.k||1)<cityK())}
function shMove(){const L=xferSrc(),u=xferUsed(),cap=xferCap(),fl=Math.max(0,cap-u.free),tl=Math.max(0,cap*3-u.tax),d=xferDeals(),nx=d<12?d+1:0;
 let h=head('🏦 Move money here',`Bring cash from your smaller, earlier cities into ${esc(S.city.n)}. Money keeps its value, but prices here are ${cityT().n==='Town'?'normal':cityK()+'× a small town'}.`);
 h+=`<div class="card"><div class="row"><div style="flex:1"><small class="sub">Tax-free left this year</small><h3>${money(fl)}</h3></div><div style="text-align:right"><small class="sub">With ${TAX*100}% tax</small><h3>${money(tl)}</h3></div></div>
 <p class="sub">🏦 Big transfers between cities need bank checks, so money arrives in yearly amounts. ${nx?`🔓 Finish one more deal here (a sale or a building) to raise your tax-free limit to ${money(40000*(1+nx))} a year.`:'Your reputation here is at the top. The limit resets every game year.'}</p></div>`;
 h+=L.map(c=>{const av=xferAvail(c),f=Math.min(fl,av),t=Math.min(tl,av);return `<div class="card"><div class="row"><div style="flex:1"><b>${esc(c.n)}</b><br><small class="sub">Cash there: ${money(av)}</small></div></div>
  <div class="btns"><button class="btn go" data-a="xfree" data-v="${esc(c.id)}"${f>=500?'':' disabled'}>Move ${money(r500(f))} tax-free</button><button class="btn alt" data-a="xtax" data-v="${esc(c.id)}"${t>=500?'':' disabled'}>Move ${money(r500(t))}, get ${money(Math.round(r500(t)*(1-TAX)))}</button></div></div>`}).join('')||'<p class="sub">Nothing to move yet. When you pass a legacy and open a bigger city, your old city appears here.</p>';
 return h}
/* ---- hot market: buying too fast pushes asking prices up ---- */
function heatN(){return S.owned.filter(h=>h.bought&&S.wk-h.bought<8).length}
function heatP(){return clamp((heatN()-3)*.04,0,.24)}
const _sellerFloorE=sellerFloor;sellerFloor=function(h){return _sellerFloorE(h)*(1+heatP())};
const _refillE=refill;refill=function(){_refillE();const p=heatP();S.market.forEach(h=>{if(h.heat===undefined){h.heat=p;if(p)h.ask=r500(h.ask*(1+p))}})};
const _vMarketE=vMarket;vMarket=function(){const p=heatP(),h=_vMarketE();if(!p)return h;return `<div class="note">📈 Sellers have noticed a big buyer in town. New asking prices are about ${Math.round(p*100)}% higher. Slow down and they'll calm.</div>`+h};
/* ---- Your cities card: show ladder, sharing and moving ---- */
function vCities(){const L=citiesGet(),T=cityT();if(!L.length&&!(S.tier>0))return '';const sh=shareIn();
 return `<div class="card"><h3>🗺️ Your cities</h3><p class="sub">You're in <b>${esc(S.city.n)}</b>, a ${T.ic} ${T.n.toLowerCase()}${T.k>1?` where prices are ${T.k}× a small town`:''}.${sh>0?` Your other cities send you <b>${money(sh)} a week</b> (25% of their rent).`:''}</p>
 ${L.map(c=>`<button class="cityrow" data-a="citygo" data-v="${esc(c.id)}"><div style="flex:1;text-align:left"><b>${esc(c.n)}</b><small>Year ${Math.floor((c.wk-1)/52)+1} · ${(TIER[[1,3,10,30,100].indexOf(c.k||1)]||TIER[0]).n}${c.leg?' · 🌟 Legacy passed':''}${c.inc?' · sends '+money((c.inc||0)*SHARE*(c.k||1)/cityK())+'/wk':''}</small></div><div style="text-align:right"><small>Net worth then</small><b>${money((c.nwd||c.nw||0)/cityK())}</b></div></button>`).join('')}
 ${xferSrc().length?'<div class="btns" style="margin-top:8px"><button class="btn go" data-a="xmove">🏦 Move money here</button></div>':''}</div>`}
document.addEventListener('click',e=>{const el=e.target.closest&&e.target.closest('[data-a]');if(!el)return;const a=el.dataset.a;
 if(a==='xmove'){e.stopImmediatePropagation();openSheet({k:'move'})}
 else if(a==='xfree'||a==='xtax'){e.stopImmediatePropagation();if(!el.disabled)xferMove(el.dataset.v,a==='xfree'?'free':'tax')}},true);
