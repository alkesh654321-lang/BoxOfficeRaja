/* ===== v3.7 Rivals act on their memory =====
   Grudge: a rival you've humiliated targets your favourite area for 12 weeks and snaps up houses there fast.
   Respect: a rival you've treated well offers a joint venture: you each put in a stake, build together, split the rent.
   Betrayal: snatch houses from a partner or mock them, and they may buy you out of the venture. */
const TGT_WK=12,JV_COOL=60;
function grudge(id){const m=rm(id);return m.steal+m.cocky*1.5+m.duelW*1.5-m.kind}
function myArea(){const c={};S.owned.forEach(h=>c[h.nb]=(c[h.nb]||0)+1);S.dev.forEach(d=>c[d.nb]=(c[d.nb]||0)+1);const L=Object.entries(c).sort((a,b)=>b[1]-a[1]);return L.length?L[0][0]:(typeof favNB==='function'?favNB():null)}
const isAre=r=>/Twins|Family|Brothers|Sisters/.test(r.n)?'are':'is',hs=n=>n===1?'house':'houses';
const actOK=id=>{const x=rvState(id);return x&&!S.acq.some(a=>a.id===id)&&!x.bust};

/* ---------- grudge: targeting your area ---------- */
function tgtTick(){const t=S.tgt;
 if(t){if(S.wk>=t.until||!actOK(t.rid)){tgtEnd();return}
  const x=rvState(t.rid);agInit(x);S.market.forEach(h=>{if(h.nb!==t.nb||h.rv||h.auc||h.tip||h.gone)return;if(R()<.5){const e=agEval(x,h,h.ask);if(agCanPay(x,h.ask,e.cost)){h.rv=t.rid;h.rvWk=S.wk;h.rvAmt=r500(h.ask*(.97+R()*.03))}}});return}
 if(S.wk<30||S.wk<(S.tgtNext||0)||R()>.06)return;const nb=myArea();if(!nb)return;
 const c=S.rv.map(x=>x.id).filter(id=>actOK(id)&&grudge(id)>=3&&rvFits(gRV(id),nb)&&S.wk>=(rm(id).tgtCool||0)).sort((a,b)=>grudge(b)-grudge(a));if(!c.length)return;
 const id=c[0],r=gRV(id),m=rm(id),n=gNB(nb).n;
 const why=m.steal>=3?`You took ${m.steal} houses from me.`:m.duelW>0?`You beat me in our duel. I don't forget.`:m.cocky>=2?`You've been mouthing off. Time to back it up.`:`You've been in my way for too long.`;
 if(tell('tgt',0,{av:r.e,col:r.col,who:r.n,role:'Rival · '+r.st,msgs:[why,pickNR('tgo'+id,[`So I'm coming to ${n}. Every house that comes up, I'm buying.`,`${n} is your home turf, right? Not for long.`,`For the next few months, ${n} is mine. Watch.`]),{n:`🎯 ${fn1(r)} ${isAre(r)} targeting ${n} for ${TGT_WK} weeks and will snap up houses there fast. Buy quickly, or wait it out.`}],
  ops:[['Bring it on. 😤','cocky'],['Can we talk about this?','talk']],rid:id,nb})){S.tgt={rid:id,nb,start:S.wk,until:S.wk+TGT_WK,me:0,them:0};S.tgtNext=S.wk+30;m.tgtCool=S.wk+52;m.tgts=(m.tgts||0)+1}}
function tgtEnd(){const t=S.tgt;S.tgt=null;if(!t)return;const r=gRV(t.rid),n=gNB(t.nb).n;if(!r)return;
 if(t.me>=t.them&&t.me>0){if(typeof addInf==='function')addInf(t.nb,2);news(`🎯 ${r.n} gave up on ${n}. You held your ground: ${t.me} ${hs(t.me)} to their ${t.them}. Your name there grows.`);S.stat.tgtWon=(S.stat.tgtWon||0)+1}
 else news(`🎯 ${r.n} stopped targeting ${n} after grabbing ${t.them} ${hs(t.them)} there${t.me?`, to your ${t.me}`:''}.`)}
const _agTakeA=agTake;agTake=function(x,h,price,how){const nb=h.nb,ok=_agTakeA.apply(this,arguments);if(ok&&S.tgt&&x.id===S.tgt.rid&&nb===S.tgt.nb)S.tgt.them++;return ok};
const _buyA=buy;buy=function(h){const nb=h.nb,r=_buyA.apply(this,arguments);if(S.owned.includes(h)&&S.tgt&&nb===S.tgt.nb)S.tgt.me++;return r};

/* ---------- respect: joint ventures ---------- */
const JVT=[{t:'apt',n:'apartment block',wk:40,k:1},{t:'hotel',n:'boutique hotel',wk:52,k:1.6},{t:'mall',n:'shopping arcade',wk:46,k:1.3}];
function jvVal(j){return j.done?Math.round(j.stake*1.4):j.stake}
function jvInc(j){return j.done?Math.round(j.stake*.0024):0}
function jvTick(){S.jv=S.jv||[];
 S.jv.forEach(j=>{if(!j.done&&S.wk>=j.start+j.wk){j.done=1;const r=gRV(j.rid);if(r)tell('jvd',0,{av:r.e,col:r.col,who:r.n,role:'Your partner',msgs:[pickNR('jvd',["Doors are open! 🎉","We did it, partner.","Ribbon cut. Tenants moving in."]),`The ${j.n} in ${gNB(j.nb).n} is finished. Your half of the rent starts this week.`,{n:`🤝 You now earn ${money(jvInc(j))} a week from it, and your share is worth ${money(jvVal(j))}.`}],ops:[['To many more! 🥂','ok']],force:1})}});
 if(S.wk<40||S.lv<3||S.wk<(S.jvNext||0)||R()>.06)return;
 const c=S.rv.map(x=>x.id).filter(id=>{const m=rm(id);return id!==S.nem&&actOK(id)&&m.kind>=1&&m.kind>m.cocky&&(S.heat[id]||0)<2&&S.wk>=(m.jvCool||0)&&!S.jv.some(j=>j.rid===id&&!j.done)});if(!c.length)return;
 const id=c[Math.floor(R()*c.length)],r=gRV(id),T=JVT[Math.floor(R()*JVT.length)],nb=pick(unlockedNB()).id,stake=r500(Math.min(clamp(netWorth()*.1,40000,4e6)*T.k,S.cash*.7));
 if(stake<40000)return;
 if(tell('jv',0,{av:r.e,col:r.col,who:r.n,role:'Rival · '+r.st,msgs:[pickNR('jvo',["You've been fair with me. That's rare in this town.","I've been thinking. We'd make good partners.","I don't say this often: I trust you."]),`I've got land in ${gNB(nb).n} and plans for a ${T.n}. I need a partner.`,`Put in ${money(stake)}, I'll match it. We split the rent 50/50. Deal?`,{card:`<span>🤝</span><div><b>Joint venture</b><small>${T.n[0].toUpperCase()+T.n.slice(1)} in ${gNB(nb).n} · ready in ${T.wk} weeks${typeof rt==='function'?' ('+rt(T.wk)+')':''}</small></div><b class="stk">${money(stake)}</b>`}],
  ops:[["I'm in. 🤝",'jvyes'],['Not right now.','jvno']],rid:id,jv:{rid:id,t:T.t,n:T.n,nb,stake,wk:T.wk}})){S.jvNext=S.wk+40;rm(id).jvCool=S.wk+JV_COOL}}
function jvSour(id){S.jv=S.jv||[];const j=S.jv.find(q=>q.rid===id&&!q.done);if(!j)return;const r=gRV(id);if(R()>.5)return;
 S.jv=S.jv.filter(q=>q!==j);const back=r500(j.stake*1.05);S.cash+=back;
 tell('jvx',0,{av:r.e,col:r.col,who:r.n,role:'Ex-partner',msgs:["Partners don't do that to each other.",`I'm buying you out of the ${j.n}. ${money(back)} is in your account. We're done.`,{n:'💔 The joint venture is over. You got your stake back plus 5%, but you lost the future rent.'}],ops:[['Fair enough.','ok']],force:1});heatAdd(id,2)}

/* replies */
const _storyActA=storyAct;storyAct=function(s,a){
 if(s.arc==='tgt'&&s.rid){const m=rm(s.rid);if(a==='cocky'){m.cocky++;heatAdd(s.rid,1);toast('🔥 Game on.')}else if(a==='talk'){if(m.kind>=1&&R()<.6){if(S.tgt)S.tgt.until=S.wk+4;toast('🤝 '+fn1(gRV(s.rid))+' agreed to back off sooner.')}else toast('😠 '+fn1(gRV(s.rid))+' isn\'t in the mood to talk.')}return null}
 if(s.arc==='jv'){if(a==='jvyes'&&s.jv){if(S.cash<s.jv.stake){toast('Not enough cash for your stake.');return null}S.cash-=s.jv.stake;S.jv=S.jv||[];S.jv.push({...s.jv,id:'jv'+S.wk+s.jv.rid,start:S.wk});rm(s.jv.rid).kind++;news('🤝 You partnered with '+gRV(s.jv.rid).n+' on a '+s.jv.n+' in '+gNB(s.jv.nb).n+'.');sfx('cash')}return null}
 if(s.arc==='rv'&&a==='cocky'&&s.rid)jvSour(s.rid);if(s.arc==='rk'&&a==='cocky'&&s.rid)jvSour(s.rid);
 return _storyActA(s,a)};
const _stealTalkA=stealTalk;stealTalk=function(h,id){if((S.jv||[]).some(j=>j.rid===id&&!j.done))return jvSour(id);return _stealTalkA(h,id)};

/* money: ventures count toward net worth and income */
const _netWorthA=netWorth;netWorth=function(){return _netWorthA()+(S.jv||[]).reduce((a,j)=>a+jvVal(j),0)};
const _weeklyIncomeA=weeklyIncome;weeklyIncome=function(){return _weeklyIncomeA()+(S.jv||[]).reduce((a,j)=>a+jvInc(j),0)};
const _nextWeekA=nextWeek;nextWeek=function(){_nextWeekA();try{(S.jv||[]).forEach(j=>{if(j.done)S.cash+=jvInc(j)});jvTick();tgtTick()}catch(e){reportErr(e)}};

/* screens */
function vJV(){const L=S.jv||[];if(!L.length)return '';return `<div class="card"><h3>🤝 Joint ventures</h3>${L.map(j=>{const r=gRV(j.rid)||{n:'Partner',e:'🤝'},pc=j.done?100:Math.round(clamp((S.wk-j.start)/j.wk,0,1)*100);
 return `<div class="cityrow" style="cursor:default"><span style="font-size:24px">${r.e}</span><div style="flex:1;text-align:left"><b>${esc(j.n[0].toUpperCase()+j.n.slice(1))}, ${gNB(j.nb).n}</b><small>With ${esc(r.n)} · ${j.done?'Earning '+money(jvInc(j))+'/week':'🏗️ '+pc+'% built'}</small>${j.done?'':`<div class="bar" style="margin-top:6px"><i style="width:${pc}%;background:var(--tape)"></i></div>`}</div><div style="text-align:right"><small>Your share</small><b>${money(jvVal(j))}</b></div></div>`}).join('')}</div>`}
const _vMineA=vMine;vMine=function(){return _vMineA()+vJV()};
const _vMarketA=vMarket;vMarket=function(){const h=_vMarketA(),t=S.tgt;if(!t)return h;const r=gRV(t.rid);if(!r)return h;
 return `<div class="note">🎯 <b>${esc(r.n)}</b> ${isAre(r)} targeting <b>${gNB(t.nb).n}</b> for ${Math.max(1,t.until-S.wk)} more weeks and will snap up houses there fast. Score so far: you ${t.me}, ${esc(fn1(r))} ${t.them}.</div>`+h};
