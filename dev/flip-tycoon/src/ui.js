
/* ================= sound ================= */
let AC=null;function ac(){if(!AC)try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}if(AC&&AC.state==='suspended')AC.resume();return AC}
function tone(f,d,dur,type,vol){const a=AC;if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+d;o.type=type||'sine';o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol||.15,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur+.05)}
function sfx(k){if(!S||S.mute||!ac())return;try{if(k==='tick')tone(880,0,.06,'triangle',.08);else if(k==='cash'){tone(1320,0,.08,'square',.06);tone(1760,.07,.18,'square',.06)}else if(k==='thud')tone(140,0,.25,'sine',.25);
 else if(k==='fanfare')[523,659,784,1047].forEach((f,i)=>tone(f,i*.11,.25,'triangle',.12));else if(k==='gavel'){tone(220,0,.08,'square',.12);tone(180,.12,.12,'square',.12)}}catch(e){}}
let tT=0;function toast(t){const e=$('toast');e.textContent=t;e.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>e.classList.remove('on'),2600)}

/* ================= render ================= */
function lvProg(){const n=LV[S.lv+1];if(!n)return 1;return clamp(Math.min(netWorth()/n.w,S.flips/Math.max(1,n.f)),0,1)}
function render(){achCheck();
 const w=netWorth(),badge=S.owned.filter(h=>(h.offers&&h.offers.length)||h.reveal||(h.state==='own'&&!h.plan)).length;
 $('hd').innerHTML=`<div class="hrow"><div class="brand">Flip Street<small>${LV[S.lv].n} · Week ${S.wk}</small></div><button class="next" data-a="next" aria-label="Next week">Next week ▸</button></div>
 <div class="stats"><div class="stat"><small>Cash</small><b class="${S.cash<0?'neg':''}">${money(S.cash)}</b></div><div class="stat"><small>Net worth</small><b>${money(w)}</b></div><div class="stat"><small>Loans</small><b>${money(S.debt)}</b></div></div>`;
 $('mn').innerHTML=({market:vMarket,mine:vMine,co:vCompany,jr:vJournal})[UI.tab]();
 const T=[['market','🏷️','Market'],['mine','🏠','My houses'],['co','👷','Company'],['jr','📰','Journal']];
 $('nv').innerHTML=T.map(t=>`<button class="${UI.tab===t[0]?'on':''}" data-a="tab" data-v="${t[0]}" aria-label="${t[2]}"><i>${t[1]}</i>${t[2]}${t[0]==='mine'&&badge?`<span class="bd">${badge}</span>`:''}</button>`).join('');
 save()}
function vMarket(){const ns=unlockedNB();let L=S.market.filter(h=>UI.nb==='all'||h.nb===UI.nb).sort((a,b)=>(b.auc||0)-(a.auc||0)||a.ask-b.ask);
 let h=`<div class="chips"><button class="chip ${UI.nb==='all'?'on':''}" data-a="nb" data-v="all">All areas</button>${NB.map(n=>{const lock=!ns.includes(n);return `<button class="chip ${UI.nb===n.id?'on':''}" data-a="nb" data-v="${n.id}" ${lock?'disabled':''}>${lock?'🔒 ':''}${n.n}</button>`}).join('')}</div>`;
 if(UI.nb!=='all'){const n=gNB(UI.nb),m=S.mkt[n.id];h+=`<div class="card"><div class="row"><h3 style="flex:1">${n.n}</h3><span class="tag ${m>=1?'grn':'red'}">${m>=1?'▲':'▼'} prices ${Math.round((m-1)*100)>=0?'+':''}${Math.round((m-1)*100)}%</span></div><p class="sub">${n.d}</p><div class="kv"><span>Typical price, renovated</span><b>${money(n.ppsf*m*(cu().m?10.76:1))} per ${cu().m?'m²':'sq ft'}</b></div></div>`}
 if(S.goal&&!S.goal.done)h+=`<div class="note">🎯 <b>Goal:</b> ${GOALS.find(g=>g.k===S.goal.k).n(S.goal.v)}. Reward ${money(S.goal.rew)}.</div>`;
 if(!L.length)h+=`<div class="empty"><b>No listings here this week</b>Tap Next week, new houses come on the market every week.</div>`;
 L.forEach(x=>{const n=gNB(x.nb);h+=`<button class="lst" data-a="open" data-v="${x.id}"><div class="pic">${houseSVG(x)}</div><div><div class="row" style="gap:6px;flex-wrap:wrap">${x.auc?'<span class="tag red">AUCTION</span>':''}${x.insp?'<span class="tag grn">Inspected</span>':''}${S.wk-x.list>=3&&!x.auc?'<span class="tag ylw">Price cut likely</span>':''}</div><h3>${esc(x.addr)}</h3><small>${n.n} · ${gST(x.sty).n}<br>${bathsNote(x)}</small><div class="price">${x.auc?'From ':''}${money(x.ask)}</div><small>Condition ${Math.round(cond(x)*100)}%</small></div></button>`});
 return h}
function stateTag(h){return h.state==='reno'?'<span class="tag ylw">Renovating</span>':h.state==='sale'?'<span class="tag red">For sale</span>':h.state==='rent'?'<span class="tag grn">Rented</span>':(h.renoDone?'<span class="tag grn">Ready to sell</span>':'<span class="tag">Ready to plan</span>')}
function vMine(){if(!S.owned.length)return `<div class="empty"><b>You don't own any houses yet</b>Find a bargain in the Market. Look for low condition and a motivated seller.</div><button class="btn" data-a="tab" data-v="market">Go to the Market</button>`;
 let h='';const busy=crewsBusy();h+=`<div class="note">👷 Crews busy: <b>${busy} of ${S.crews}</b>${busy>=S.crews?'. Hire another in Company to renovate more houses at once.':''}</div>`;
 S.owned.forEach(x=>{const v=trueValue(x),n=gNB(x.nb),inv=x.paid+x.spent+(x.held||0);
  h+=`<button class="lst" data-a="mine" data-v="${x.id}"><div class="pic">${houseSVG(x)}</div><div><div class="row" style="gap:6px;flex-wrap:wrap">${stateTag(x)}${x.offers&&x.offers.length?`<span class="tag red">${x.offers.length} offer${x.offers.length>1?'s':''}!</span>`:''}${x.reveal?'<span class="tag grn">✨ Reveal ready</span>':''}</div><h3>${esc(x.addr)}</h3><small>${n.n} · ${gST(x.sty).n}</small>
  ${x.state==='reno'?`<div class="bar" style="margin:6px 0 2px"><i style="width:${(1-x.left/x.total)*100}%;background:var(--tape)"></i></div><small>${x.left} week${x.left!==1?'s':''} left</small>`:x.state==='rent'?`<small>Rent <b>${money(x.rent)}</b>/week · earned ${money(x.earned||0)}</small>`:`<small>Worth about <b>${money(v)}</b> · in it for ${money(inv)}</small>`}</div></button>`});
 return h}
function vCompany(){const n=LV[S.lv+1],w=netWorth();
 let h=`<div class="card"><small class="sub">Your rank</small><h2>${LV[S.lv].n}</h2>${n?`<div class="lvl"><i style="width:${lvProg()*100}%"></i></div><p class="sub">Next: <b>${n.n}</b> at ${money(n.w)} net worth and ${n.f} houses sold. ${NB.find(x=>x.lv===S.lv+2)?'Unlocks '+NB.find(x=>x.lv===S.lv+2).n+'.':''}</p>`:'<p class="sub">You made it to the top. Keep growing your empire.</p>'}</div>`;
 h+=`<div class="card"><h3>Track record</h3><div class="kv"><span>Houses sold</span><b>${S.flips}</b></div><div class="kv"><span>Total profit</span><b class="${S.profit>=0?'pos':'neg'}">${money(S.profit)}</b></div><div class="kv"><span>Best flip</span><b class="pos">${money(S.best)}</b></div><div class="kv"><span>Rentals</span><b>${S.owned.filter(x=>x.state==='rent').length}, ${money(S.owned.filter(x=>x.state==='rent').reduce((a,x)=>a+x.rent,0))}/week</b></div></div>`;
 const cc=CREWC[S.crews];h+=`<div class="card"><h3>👷 Crews</h3><p class="sub">Each crew renovates one house at a time.</p><div class="kv"><span>Crews</span><b>${S.crews}</b></div>${cc?`<button class="btn" data-a="crew" ${S.cash<cc?'disabled':''}>Hire crew ${S.crews+1} for ${money(cc)}</button>`:'<div class="tag grn">Maximum crews</div>'}
 ${speedCost()?`<button class="btn alt" data-a="speed" ${S.cash<speedCost()?'disabled':''}>⚡ Faster tools (${money(speedCost())})</button>`:'<div class="tag grn">Fastest tools</div>'}</div>`;
 h+=`<div class="card"><h3>🏦 Bank</h3><div class="kv"><span>Mortgage rate</span><b>${(S.rate*100).toFixed(2)}%</b></div><div class="kv"><span>You owe</span><b>${money(S.debt)}</b></div><div class="kv"><span>Interest per week</span><b class="neg">${money(S.debt*S.rate/52)}</b></div><p class="sub">You can borrow up to ${S.lv>=2?75:60}% of the value of your houses. A house's loan is repaid when you sell it.</p><div class="kv"><span>You can still borrow</span><b>${money(creditLeft())}</b></div>${creditLeft()>=5000?`<div class="btns"><button class="btn alt" data-a="borrow" data-v="10000">Borrow ${money(10000)}</button><button class="btn alt" data-a="borrow" data-v="max">Borrow ${money(creditLeft())}</button></div>`:''}${S.debt>0?`<div class="btns"><button class="btn alt" data-a="pay" data-v="10000">Repay ${money(10000)}</button><button class="btn alt" data-a="pay" data-v="all">Repay all</button></div>`:''}</div>`;
 h+=`<div class="card"><h3>⚙️ Settings</h3><div class="chips">${Object.keys(CUR).map(k=>`<button class="chip ${S.cur===k?'on':''}" data-a="cur" data-v="${k}">${CUR[k].s} ${k}</button>`).join('')}</div><div class="btns"><button class="btn alt" data-a="mute">${S.mute?'🔇 Sound off':'🔊 Sound on'}</button><button class="btn alt" data-a="news">What's new</button></div><button class="btn alt" style="color:var(--sold);border-color:var(--sold)" data-a="askreset">Start a new game</button><p class="sub center">Flip Street v${GAME_VER} · Saffron Studio</p></div>`;
 return h}
function vJournal(){let h=`<div class="card"><h3>🏆 Achievements</h3>${ACH.map(a=>`<div class="kv"><span>${S.ach[a[0]]?'✅':'⬜'} <b>${a[1]}</b> · ${a[2]}</span></div>`).join('')}</div>`;
 h+=`<div class="card"><h3>📒 Sales</h3>${S.log.length?S.log.slice(0,12).map(l=>`<div class="kv"><span>${esc(l.addr)} <small class="sub">(${gNB(l.nb).n}, week ${l.wk})</small></span><b class="${l.profit>=0?'pos':'neg'}">${l.profit>=0?'+':''}${money(l.profit)}</b></div>`).join(''):'<p class="sub">Your sold houses will appear here.</p>'}</div>`;
 h+=`<div class="card"><h3>📰 News</h3>${S.news.slice(0,14).map(n=>`<div class="kv"><span>${esc(n.t)}</span><small class="sub">wk ${n.wk}</small></div>`).join('')||'<p class="sub">Nothing yet.</p>'}</div>`;return h}

/* ================= sheets ================= */
function openSheet(s){UI.sheet=s;renderSheet()}
function closeSheet(){UI.sheet=null;renderSheet();render();nextQueue()}
function renderSheet(){const s=UI.sheet,el=$('sh');if(!s){el.innerHTML='';return}
 const f={list:shList,auc:shAuc,mine:shMine,plan:shPlan,sellp:shSell,reveal:shReveal,sold:shSold,level:shLevel,goal:shGoal,surprise:shSurprise,welcome:shWelcome,reset:shReset,broke:shBroke,news:shNews}[s.k];
 el.innerHTML=`<div class="scrim" data-a="scrim"><div class="sheet" role="dialog" aria-modal="true">${f(s)}</div></div>`;if(s.k==='reveal')baInit()}
const head=(t,sub)=>`<div class="row" style="align-items:flex-start"><div style="flex:1"><h2>${t}</h2>${sub?`<p class="sub">${sub}</p>`:''}</div><button class="x" data-a="close" aria-label="Close">✕</button></div>`;
function compRows(x,showQ){return COMP.map(c=>{const v=x.c[c.k],col=v<35?'var(--sold)':v<65?'var(--tape)':'var(--lawn)',iss=(x.iss||[]).find(i=>i.c===c.k&&i.known&&!i.fixed);
 return `<div class="comp"><div class="ic">${c.ic}</div><div><b>${c.n}</b>${showQ&&x.q[c.k]?`<span class="q tag ${x.q[c.k]===2?'ylw':'grn'}">${QN[x.q[c.k]]}</span>`:''}${iss?`<br><small class="neg">⚠️ ${esc(iss.n)}</small>`:''}<div class="bar" style="margin-top:5px"><i style="width:${v}%;background:${col}"></i></div></div><small>${Math.round(v)}%</small></div>`}).join('')}
function shList(s){const h=S.market.find(x=>x.id===s.id);if(!h)return head('Gone')+'<p class="sub">This house was sold to someone else.</p>';const n=gNB(h.nb),ic=r500(250+h.sq*.25*n.lab),ready=value({...h,c:Object.fromEntries(COMP.map(c=>[c.k,95])),q:Object.fromEntries(COMP.map(c=>[c.k,1])),iss:[]},1);
 const loan=maxLoan(h.ask),need=Math.max(0,h.ask+closing(h.ask)-S.cash);
 return head(esc(h.addr),`${n.n} · ${gST(h.sty).n} · ${bathsNote(h)}`)+`<div class="hero">${houseSVG(h)}<span class="sign">FOR SALE</span></div>
 <div class="card"><div class="row"><div style="flex:1"><small class="sub">Asking price</small><div class="big">${money(h.ask)}</div></div><div style="text-align:right"><small class="sub">After a standard renovation</small><div class="price pos">≈ ${money(ready)}</div></div></div>
 <p class="sub">👤 ${esc(h.seller)}: “${esc(h.why)}”${S.wk-h.list>=2?` Listed ${S.wk-h.list} weeks ago.`:''}</p></div>
 <div class="card"><div class="row"><h3 style="flex:1">Condition</h3><b>${Math.round(cond(h)*100)}%</b></div>${compRows(h)}
 ${h.insp?(h.iss.length?`<div class="note bad">🔍 Inspection found ${h.iss.length} problem${h.iss.length>1?'s':''}. Fixing ${h.iss.length>1?'them':'it'} will cost extra during the renovation, so offer less.</div>`:'<div class="note good">🔍 Inspection: no hidden problems.</div>'):`<div class="note">Old houses hide surprises. An inspection shows them before you buy.</div><button class="btn alt" data-a="insp" data-v="${h.id}" ${S.cash<ic?'disabled':''}>🔍 Inspect for ${money(ic,false)}</button>`}</div>
 <div class="card"><h3>Make an offer</h3><input type="range" id="ofr" min="${r500(h.ask*.7)}" max="${h.ask}" step="500" value="${h.counter||r500(h.ask*.9)}" aria-label="Your offer"><div class="row"><div style="flex:1"><small class="sub">Your offer</small><div class="price" id="ofv">${money(h.counter||r500(h.ask*.9),false)}</div></div><small class="sub" style="text-align:right">+ ${money(closing(h.ask),false)} closing costs</small></div>
 ${h.counter?`<div class="note">💬 ${esc(h.seller.split(' ')[0])} counters at <b>${money(h.counter,false)}</b>. ${h.tries>=2?'Last chance, they will walk away next time.':''}</div>`:''}
 ${need>0?`<p class="sub">You're ${money(need,false)} short. The bank can lend up to ${money(loan)} (${S.lv>=2?75:60}% of the price).</p>`:''}
 <div class="btns"><button class="btn go" data-a="offer" data-v="${h.id}">Send offer</button>${need>0?`<button class="btn" data-a="offerL" data-v="${h.id}" ${need>loan?'disabled':''}>Offer with a loan</button>`:''}</div></div>`}
function shAuc(s){const h=S.market.find(x=>x.id===s.id);if(!h)return head('Auction over');const n=gNB(h.nb);if(!s.st){s.st={bid:h.ask,lead:null,log:['Auctioneer: "We start at '+money(h.ask,false)+'."'],rivals:[0,1,2].map(i=>({n:pick(FIRST)+' '+pick(LAST),max:r500(trueValue(h)*(.72+R()*.22)+(h.iss.length?h.iss.reduce((a,x)=>a+x.cost,0)*n.ppsf*h.sq*.4:0))})),done:0}}
 const st=s.st,inc=r500(Math.max(1000,h.ask*.02)),maxCash=S.cash+maxLoan(st.bid+inc);
 return head('🔨 Auction: '+esc(h.addr),`${n.n} · ${gST(h.sty).n} · ${bathsNote(h)}`)+`<div class="hero">${houseSVG(h)}<span class="sign">AUCTION</span></div>
 <div class="note">${h.insp?'You inspected it.':'Sold as seen, no inspection allowed at auction.'} Condition ${Math.round(cond(h)*100)}%. A standard renovation would make it worth about ${money(value({...h,c:Object.fromEntries(COMP.map(c=>[c.k,95])),q:Object.fromEntries(COMP.map(c=>[c.k,1])),iss:[]},1))}.</div>
 <div class="card center"><small class="sub">Current bid</small><div class="big">${money(st.bid,false)}</div><b>${st.lead==='you'?'🙋 You are winning':st.lead?'👤 '+esc(st.lead)+' leads':'No bids yet'}</b></div>
 <div class="bidlog">${st.log.map(l=>`<div>${esc(l)}</div>`).join('')}</div>
 ${st.done?`<button class="btn" data-a="close">Close</button>`:`<div class="btns"><button class="btn go" data-a="bid" data-v="${inc}" ${st.bid+inc>maxCash?'disabled':''}>Bid ${money(st.bid+(st.lead?inc:0),false)}</button><button class="btn alt" data-a="bid" data-v="${inc*3}" ${st.bid+inc*3>maxCash?'disabled':''}>Jump +${money(inc*3)}</button></div><button class="btn alt" data-a="aucq">Walk away</button><p class="sub center">You can use a bank loan for up to ${S.lv>=2?75:60}% of the price.</p>`}`}
function bidAct(s,inc){const h=S.market.find(x=>x.id===s.id),st=s.st;const my=st.lead?st.bid+inc:st.bid;st.bid=my;st.lead='you';st.log.unshift('You bid '+money(my,false));sfx('tick');
 const alive=st.rivals.filter(r=>r.max>=st.bid+r500(Math.max(1000,h.ask*.02)));
 if(alive.length){const r=alive.sort((a,b)=>b.max-a.max)[R()<.6?0:alive.length-1],nb=Math.min(r.max,st.bid+r500(Math.max(1000,h.ask*.02))*(R()<.3?2:1));st.bid=nb;st.lead=r.n;st.log.unshift(r.n+' bids '+money(nb,false))}
 else{st.log.unshift('Going once… going twice… SOLD to you!');st.done=1;sfx('gavel');S.stat.auctions++;const cl=closing(my),need=Math.max(0,my+cl-S.cash+3000);buy(h,my,need>0)}
 renderSheet();render()}
function aucQuit(s){const h=S.market.find(x=>x.id===s.id),st=s.st;if(st&&!st.done){const r=st.rivals.sort((a,b)=>b.max-a.max)[0];st.log.unshift('SOLD to '+r.n+' for '+money(Math.max(st.bid,r500(st.bid*1.02)),false)+'.');st.done=1;S.market=S.market.filter(x=>x!==h);sfx('gavel')}renderSheet();render()}
function shMine(s){const h=S.owned.find(x=>x.id===s.id);if(!h)return head('Sold')+'<button class="btn" data-a="close">Close</button>';const n=gNB(h.nb),v=trueValue(h),inv=h.paid+h.spent+(h.held||0),fee=agentFee(v),est=v-fee-inv;
 let b=head(esc(h.addr),`${n.n} · ${gST(h.sty).n} · ${bathsNote(h)}`)+`<div class="hero">${houseSVG(h)}${h.state==='sale'?'<span class="sign">FOR SALE</span>':h.state==='rent'?'<span class="sign rent">RENTED</span>':h.state==='reno'?'<span class="sign wip">WORK IN PROGRESS</span>':''}</div>`;
 b+=`<div class="card"><div class="kv"><span>Worth now</span><b>${money(v)}</b></div><div class="kv"><span>You paid</span><b>${money(h.paid)}</b></div><div class="kv"><span>Spent on work, closing, holding</span><b>${money(h.spent+(h.held||0))}</b></div><div class="kv"><span>If you sold at this value (after 5% agent fee)</span><b class="${est>=0?'pos':'neg'}">${est>=0?'+':''}${money(est)}</b></div>${h.loan?`<div class="kv"><span>Loan on this house</span><b>${money(h.loan)}</b></div>`:''}</div>`;
 if(h.reveal)b+=`<button class="btn go" data-a="reveal" data-v="${h.id}">✨ See the before and after</button>`;
 if(h.state==='reno')b+=`<div class="card"><h3>Renovation</h3><div class="bar"><i style="width:${(1-h.left/h.total)*100}%;background:var(--tape)"></i></div><p class="sub">${h.left} week${h.left!==1?'s':''} left. ${h.tasks.map(t=>(t.done?'✅ ':'🔨 ')+gC(t.k).n+' ('+['repair','remodel','luxury'][t.l]+')').join(' · ')}</p><button class="btn" data-a="next">Next week ▸</button></div>`;
 if(h.state==='own')b+=`<div class="btns"><button class="btn" data-a="plan" data-v="${h.id}">🔨 Plan renovation</button></div><div class="btns"><button class="btn go" data-a="sellp" data-v="${h.id}">🏷️ Sell</button><button class="btn alt" data-a="rent" data-v="${h.id}">🏡 Rent out (${money(rentFor(h))}/wk)</button></div>`;
 if(h.state==='sale'){b+=`<div class="card"><div class="row"><h3 style="flex:1">For sale at ${money(h.price)}</h3>${h.staged?'<span class="tag grn">Staged</span>':''}</div><p class="sub">Listed ${S.wk-h.listed} week${S.wk-h.listed!==1?'s':''}. Offers last 2 weeks.</p>`+
  ((h.offers&&h.offers.length)?h.offers.map(o=>{const p=o.amt-agentFee(o.amt)-inv;return `<div class="opt"><b>${esc(o.who)}</b><small>Profit after fees ${p>=0?'+':''}${money(p)}</small><span class="c">${money(o.amt,false)}</span></div><div class="btns"><button class="btn go" data-a="accept" data-v="${o.id}">Accept</button><button class="btn alt" data-a="decline" data-v="${o.id}">Decline</button></div>`}).join(''):'<div class="note">No offers yet. A lower price brings offers faster.</div><button class="btn" data-a="next">Next week ▸</button>')+
  `<div class="btns"><button class="btn alt" data-a="sellp" data-v="${h.id}">Change price</button><button class="btn alt" data-a="unlist" data-v="${h.id}">Take off market</button></div></div>`}
 if(h.state==='rent')b+=`<div class="card"><div class="kv"><span>Rent</span><b class="pos">${money(h.rent)}/week</b></div><div class="kv"><span>Earned so far</span><b>${money(h.earned||0)}</b></div><p class="sub">Tenants pay every week. Small repairs come up now and then.</p><button class="btn alt" data-a="evict" data-v="${h.id}">End the lease (to sell or renovate)</button></div>`;
 b+=`<div class="card"><h3>Condition ${Math.round(cond(h)*100)}%</h3>${compRows(h,1)}</div>`;return b}
function shPlan(s){const h=S.owned.find(x=>x.id===s.id);h.plan=h.plan||{};const n=gNB(h.nb),base=trueValue(h);
 const sim={...h,c:{...h.c},q:{...h.q},iss:h.iss.map(i=>({...i}))};Object.entries(h.plan).forEach(([k,l])=>{sim.c[k]=l===0?Math.max(sim.c[k],77):l===2?100:95;if(l)sim.q[k]=Math.max(sim.q[k],l);sim.iss.forEach(i=>{if(i.c===k)i.fixed=1})});
 const after=trueValue(sim),cost=planCost(h),wks=Object.keys(h.plan).length?Math.max(1,Math.ceil(Object.values(h.plan).reduce((a,l)=>a+taskWk(l)*(1-S.speed*.2),0))):0;
 let b=head('Plan the renovation',esc(h.addr)+' · '+n.n)+`<div class="card"><div class="kv"><span>Worth now</span><b>${money(base)}</b></div><div class="kv"><span>Worth after this work</span><b class="pos">${money(after)}</b></div><div class="kv"><span>Cost of work</span><b class="neg">${money(cost)}</b></div><div class="kv"><span>Value added minus cost</span><b class="${after-base-cost>=0?'pos':'neg'}">${after-base-cost>=0?'+':''}${money(after-base-cost)}</b></div><div class="kv"><span>Time</span><b>${wks} week${wks!==1?'s':''}</b></div></div>`;
 if(n.lux<.6)b+=`<div class="note">💡 ${n.n} buyers won't pay much extra for luxury. Standard work usually earns more here.</div>`;else if(n.lux>=1.2)b+=`<div class="note good">💎 ${n.n} buyers love luxury. Premium finishes pay off here.</div>`;
 COMP.forEach(c=>{const opts=[0,1,2].filter(l=>planOK(h,c.k,l));const iss=h.iss.find(i=>i.c===c.k&&i.known&&!i.fixed);
  b+=`<div class="card"><div class="row"><div style="font-size:22px">${c.ic}</div><h3 style="flex:1">${c.n}</h3><small class="sub">${Math.round(h.c[c.k])}%${h.q[c.k]?' · '+QN[h.q[c.k]]:''}</small></div>${iss?`<small class="neg">⚠️ ${esc(iss.n)} (fixed by any work here)</small>`:''}
  ${opts.length?opts.map(l=>`<button class="opt ${h.plan[c.k]===l?'on':''}" data-a="pl" data-v="${c.k}:${l}"><b>${['Repair','Remodel','Luxury'][l]}</b><small>${l===0?'Fix it up to about 77%':l===1?'Brand new, standard finish':'Top-end finish, best in rich areas'} · ${l===0?'quick':l===1?'1 week':'1.5 weeks'}</small><span class="c">${money(taskCost(h,c.k,l))}</span></button>`).join(''):'<small class="sub">Nothing to do here.</small>'}</div>`});
 b+=`<div class="btns" style="position:sticky;bottom:0;background:var(--bg);padding-top:6px"><button class="btn alt" data-a="plclear">Clear</button><button class="btn go" data-a="plgo" data-v="${h.id}" ${!cost||S.cash<cost?'disabled':''}>Start work · ${money(cost)}</button></div>${cost>S.cash&&cost-S.cash<=creditLeft()?`<button class="btn alt" data-a="borrow" data-v="${r500(cost-S.cash+1000)}">🏦 Borrow ${money(r500(cost-S.cash+1000))} for the work</button>`:cost>S.cash?'<p class="sub center neg">Not enough cash, and the bank won\'t lend that much.</p>':''}${crewsBusy()>=S.crews?'<p class="sub center neg">All crews are busy. Work will need a free crew.</p>':''}`;return b}
function shSell(s){const h=S.owned.find(x=>x.id===s.id),v=trueValue(h),inv=h.paid+h.spent+(h.held||0);s.p=s.p||r500(h.price||v*1.04);const stc=r500(value(h)*.008);
 return head('Sell '+esc(h.addr))+`<div class="card"><div class="kv"><span>Estimated value</span><b>${money(v)}</b></div><div class="kv"><span>You're in for</span><b>${money(inv)}</b></div></div>
 <div class="card"><h3>Asking price</h3><input type="range" id="spr" min="${r500(v*.8)}" max="${r500(v*1.25)}" step="500" value="${s.p}" aria-label="Asking price"><div class="row"><div style="flex:1" class="price" id="spv">${money(s.p,false)}</div><small class="sub" id="spn">${s.p>v*1.08?'High: offers will be slow':s.p<v*.95?'Low: quick sale':'Fair price'}</small></div>
 <p class="sub">Profit if it sells at this price, after the 5% agent fee: <b id="spp" class="${s.p-agentFee(s.p)-inv>=0?'pos':'neg'}">${money(s.p-agentFee(s.p)-inv)}</b></p>
 ${h.staged?'<div class="tag grn">Already staged</div>':`<button class="opt ${s.stage?'on':''}" data-a="stage"><b>🛋️ Home staging</b><small>Designer furniture for viewings. More offers, slightly higher.</small><span class="c">${money(stc)}</span></button>`}
 <button class="btn go" data-a="listgo" data-v="${h.id}">List for sale</button></div>`}
function baInit(){const el=document.querySelector('.ba');if(!el)return;const set=x=>{const r=el.getBoundingClientRect();el.style.setProperty('--p',clamp((x-r.left)/r.width*100,0,100)+'%')};let d=0;
 el.addEventListener('pointerdown',e=>{d=1;set(e.clientX);el.setPointerCapture(e.pointerId)});el.addEventListener('pointermove',e=>{if(d)set(e.clientX)});el.addEventListener('pointerup',()=>d=0);
 let p=100;const t0=performance.now(),go=t=>{const k=Math.min(1,(t-t0)/1400);p=100-k*k*(3-2*k)*55;el.style.setProperty('--p',p+'%');if(k<1&&!d)requestAnimationFrame(go)};if(!matchMedia('(prefers-reduced-motion:reduce)').matches)requestAnimationFrame(go);else el.style.setProperty('--p','45%')}
function shReveal(s){const h=S.owned.find(x=>x.id===s.id);if(!h)return head('Reveal');h.reveal=0;const bv=s.bv||(s.bv=value({...h,c:h.before.c,q:h.before.q},1)),av=trueValue(h);if(!s.snd){s.snd=1;setTimeout(()=>sfx('fanfare'),300)}
 return head('✨ The big reveal',esc(h.addr))+`<div class="ba"><div>${houseSVG(h,{c:h.before.c,q:h.before.q,k:'b'})}</div><div class="af">${houseSVG(h,{k:'a'})}</div><span class="lb" style="left:8px">BEFORE</span><span class="lb" style="right:8px">AFTER</span><div class="hd"></div></div>
 <p class="sub center">Drag across the picture to compare.</p><div class="card center"><small class="sub">Value went from ${money(bv)} to</small><div class="big pos">${money(av)}</div><b class="pos">+${money(av-bv)}</b></div><div class="btns"><button class="btn go" data-a="sellp" data-v="${h.id}">🏷️ Sell it</button><button class="btn alt" data-a="mine" data-v="${h.id}">Not yet</button></div>`}
function shSold(s){const h=s.h;return `<div class="hero">${houseSVG(h)}<span class="sign sold">SOLD</span></div><div class="center"><h2>${s.profit>=0?'Sold!':'Sold at a loss'}</h2><p class="sub">${esc(s.who)} bought ${esc(s.addr)} for ${money(s.amt,false)}.</p><div class="big ${s.profit>=0?'pos':'neg'}">${s.profit>=0?'+':''}${money(s.profit,false)}</div><p class="sub">profit after all costs</p></div><button class="btn" data-a="close">Find the next one</button>`}
function shLevel(s){const l=LV[s.lv];return `<div class="center"><div style="font-size:54px">🏆</div><small class="sub">New rank</small><h2>${l.n}</h2><p class="sub">${NB.find(x=>x.lv===s.lv+1)?'New area unlocked: <b>'+NB.find(x=>x.lv===s.lv+1).n+'</b>. ':''}${s.lv===2?'The bank now lends up to 75% of a price. ':''}Bigger houses, bigger profits.</p></div><button class="btn go" data-a="close">Let's go</button>`}
function shGoal(s){return `<div class="center"><div style="font-size:48px">🎯</div><h2>Goal complete</h2><p class="sub">Reward paid: <b class="pos">${money(s.rew,false)}</b></p></div><button class="btn" data-a="close">Nice</button>`}
function shSurprise(s){const h=S.owned.find(x=>x.id===s.id);return `<div class="center"><div style="font-size:48px">😱</div><h2>Surprise!</h2><p class="sub">The crew found: <b>${esc(s.n)}</b> at ${h?esc(h.addr):'the house'}.</p><div class="big neg">−${money(s.c,false)}</div><p class="sub">and ${s.wk} more week${s.wk>1?'s':''}. An inspection would have warned you.</p></div><button class="btn" data-a="close">Fix it</button>`}
function shWelcome(){return `<div class="center"><div style="font-size:52px">🔑</div><h2>Welcome to Flip Street</h2><p class="sub">Buy run-down houses, fix them up, and sell them for a profit. Start with ${money(60000)} and a dream.</p></div><div class="card"><h3>Which currency?</h3><div class="chips">${Object.keys(CUR).map(k=>`<button class="chip ${S.cur===k?'on':''}" data-a="cur" data-v="${k}">${CUR[k].s} ${k}</button>`).join('')}</div><p class="sub">You can change it later in Company.</p></div>
 <div class="card"><b>How to flip</b><p class="sub">1. Pick a cheap house in the Market. Inspect it if you can.<br>2. Make an offer. Motivated sellers take less.<br>3. Plan the renovation and start work.<br>4. Enjoy the reveal, then sell or rent it out.</p></div><button class="btn go" data-a="close">Start flipping</button>`}
function shReset(){return head('Start a new game?')+'<p class="sub">Your houses and money will be lost.</p><div class="btns"><button class="btn alt" data-a="close">Cancel</button><button class="btn red" data-a="reset">Start over</button></div>'}
function shBroke(){return head('🏦 The bank is worried')+`<p class="sub">You're ${money(-S.cash,false)} in the red. Sell or rent a house soon, or start over.</p><div class="btns"><button class="btn" data-a="close">I'll fix it</button><button class="btn red" data-a="askreset">Start over</button></div>`}
function shNews(){return head("What's new in v"+GAME_VER)+'<div class="card"><p class="sub">The first release of Flip Street. Six neighbourhoods, auctions, inspections, room-by-room renovations, the before-and-after reveal, rentals, crews and loans.</p></div><button class="btn" data-a="close">OK</button>'}
function nextQueue(){if(UI.sheet||!QUEUE.length)return;openSheet(QUEUE.shift())}

/* ================= input ================= */
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el)return;const a=el.dataset.a,v=el.dataset.v,s=UI.sheet;ac();
 if(a==='scrim'){if(e.target===el)closeSheet();return}
 if(a==='next'){nextWeek();render();if(UI.sheet&&QUEUE.length)UI.sheet=null;renderSheet();nextQueue();sfx('tick');return}
 if(a==='tab'){UI.tab=v;if(s)UI.sheet=null,renderSheet();render();scrollTo(0,0);return}
 if(a==='nb'){UI.nb=v;render();return}
 if(a==='close'){closeSheet();return}
 if(a==='open'){const h=S.market.find(x=>x.id==v);openSheet({k:h.auc?'auc':'list',id:h.id});return}
 if(a==='insp'){inspect(S.market.find(x=>x.id==v));return}
 if(a==='offer'||a==='offerL'){const h=S.market.find(x=>x.id==v),amt=+$('ofr').value;const need=amt+closing(amt)-S.cash;if(a==='offer'&&need>0)return toast('Not enough cash. Use a loan.');const r=offer(h,amt,a==='offerL');
  if(r==='yes'){UI.sheet={k:'mine',id:h.id};UI.tab='mine';toast('🔑 Offer accepted! The house is yours.');render();renderSheet()}else if(r==='walk'){toast(h.seller.split(' ')[0]+' walked away. The house is off the market.');closeSheet()}else{renderSheet();sfx('thud')}return}
 if(a==='bid'){bidAct(s,+v);return}
 if(a==='aucq'){aucQuit(s);return}
 if(a==='mine'){openSheet({k:'mine',id:+v});return}
 if(a==='plan'){openSheet({k:'plan',id:+v});return}
 if(a==='pl'){const h=S.owned.find(x=>x.id===s.id),[k,l]=v.split(':');if(h.plan[k]===+l)delete h.plan[k];else h.plan[k]=+l;renderSheet();return}
 if(a==='plclear'){S.owned.find(x=>x.id===s.id).plan={};renderSheet();return}
 if(a==='plgo'){const h=S.owned.find(x=>x.id==v);startReno(h);if(h.state==='reno'){UI.sheet={k:'mine',id:h.id};toast('🔨 Work started!')}renderSheet();render();return}
 if(a==='sellp'){openSheet({k:'sellp',id:+v});return}
 if(a==='stage'){s.stage=!s.stage;renderSheet();return}
 if(a==='listgo'){const h=S.owned.find(x=>x.id==v);listForSale(h,s.p,s.stage);openSheet({k:'mine',id:h.id});render();toast('🏷️ Listed for sale.');return}
 if(a==='accept'){const h=S.owned.find(x=>x.id===s.id),o=h.offers.find(x=>x.id==v);UI.sheet=null;sell(h,o);render();nextQueue();return}
 if(a==='decline'){const h=S.owned.find(x=>x.id===s.id);h.offers=h.offers.filter(x=>x.id!=v);renderSheet();render();return}
 if(a==='unlist'){unlist(S.owned.find(x=>x.id==v));renderSheet();render();return}
 if(a==='rent'){const h=S.owned.find(x=>x.id==v);rentOut(h);checkGoal('rent');renderSheet();render();nextQueue();return}
 if(a==='evict'){const h=S.owned.find(x=>x.id==v);h.state='own';renderSheet();render();return}
 if(a==='reveal'){openSheet({k:'reveal',id:+v});return}
 if(a==='crew'){hireCrew();render();return}
 if(a==='speed'){upSpeed();render();return}
 if(a==='pay'){loanPay(v==='all'?S.debt:+v);render();return}
 if(a==='borrow'){borrow(v==='max'?creditLeft():+v);render();renderSheet();return}
 if(a==='cur'){S.cur=v;render();renderSheet();return}
 if(a==='mute'){S.mute=!S.mute;render();return}
 if(a==='news'){openSheet({k:'news'});return}
 if(a==='askreset'){openSheet({k:'reset'});return}
 if(a==='reset'){const c=S.cur;S=fresh(c);refill();UI.sheet=null;UI.tab='market';renderSheet();render();openSheet({k:'welcome'});return}
});
document.addEventListener('input',e=>{const t=e.target,s=UI.sheet;if(t.id==='ofr'){$('ofv').textContent=money(+t.value,false)}
 if(t.id==='spr'&&s){s.p=+t.value;const h=S.owned.find(x=>x.id===s.id),v=trueValue(h),inv=h.paid+h.spent+(h.held||0),p=s.p-agentFee(s.p)-inv;$('spv').textContent=money(s.p,false);$('spn').textContent=s.p>v*1.08?'High: offers will be slow':s.p<v*.95?'Low: quick sale':'Fair price';const e=$('spp');e.textContent=money(p);e.className=p>=0?'pos':'neg'}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&UI.sheet)closeSheet()});

/* ================= boot ================= */
function start(){S=load();const first=!S;if(!S){S=fresh();refill()}
 if(S.ver!==GAME_VER){S.ver=GAME_VER}
 render();if(first)openSheet({k:'welcome'});else nextQueue()}
start();
