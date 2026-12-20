/* ================= v2.1: more house stories ================= */
STORIES.push(
 {k:'bunker',ic:'🛡️',t:'An old neighbour swears there is a Cold War bunker under the garden.'},
 {k:'icon',ic:'📐',t:'Designed by a famous 1950s architect. Restore it properly (6+ parts remodelled) and collectors will pay a fortune.'},
 {k:'protest',ic:'📢',t:'Neighbours are fighting a car park plan next door. The owner is nervous. It could go either way.'});
FINDS.push({k:'bunker',ic:'🛡️',t:'The bunker is real! Dry, solid, and perfect as a wine cellar or cinema room.',fx:h=>{h.vb=(h.vb||0)+.06;return 'Buyers love a secret room. About 6% more value.'},story:1});
const _addStory=addStory;addStory=function(h){_addStory(h);if(h.story==='protest'){h.mot=.85;h.prot=1}};
const _findRoll=findRoll;findRoll=function(h){if(h.story==='bunker'&&!h.bunkD){h.bunkD=1;const f=FINDS.find(x=>x.k==='bunker'),msg=f.fx(h);S.stat.finds++;cprog('find');news('🛡️ The secret bunker at '+h.addr+' is real!');queue({k:'find',ic:f.ic,t:f.t,msg,cash:0,addr:h.addr});return}
 const save=FINDS.filter(f=>f.story);save.forEach(f=>FINDS.splice(FINDS.indexOf(f),1));_findRoll(h);save.forEach(f=>FINDS.push(f))};
const _storyDone=storyDone;storyDone=function(h){_storyDone(h);if(h.story==='icon'&&!h.iconD&&COMP.filter(c=>h.q[c.k]>=1).length>=6){h.iconD=1;h.vb=(h.vb||0)+.1;news('📐 Design magazines are calling. Your restored icon at '+h.addr+' is now a collector\'s piece (+10%).')}};
function protestTick(h){if(!h.prot||S.wk-h.bought<5||R()>.15)return;h.prot=0;if(R()<.55){h.vb=(h.vb||0)+.06;paper('Car park plan scrapped','Neighbours win their fight. The street stays green and quiet.','Your house at '+h.addr+' is worth 6% more.','📢')}else{h.vb=(h.vb||0)-.04;news('📢 The car park next to '+h.addr+' got approved. Value down 4%.')}}

/* ================= v2.1: design styles & trends ================= */
const DSG=[{k:'modern',n:'Modern',ic:'◼️',col:'#D8DAD6',trim:'#2F3A40'},{k:'farm',n:'Farmhouse',ic:'🌾',col:'#F3F0E7',trim:'#33403A'},{k:'classic',n:'Classic',ic:'🏛️',col:'#C9D6DF',trim:'#FFFFFF'},{k:'coastal',n:'Coastal',ic:'🐚',col:'#BCD9E3',trim:'#FFFFFF'}];
const gDSG=k=>DSG.find(d=>d.k===k);
function trendTick(){NB.forEach((n,i)=>{if(!S.trend[n.id]||(S.wk+i*3)%13===0){const old=S.trend[n.id];S.trend[n.id]=pick(DSG.filter(d=>d.k!==old)).k;if(old&&unlockedNB().includes(n)&&R()<.5)news('🎨 Buyers in '+n.n+' now want '+gDSG(S.trend[n.id]).n.toLowerCase()+' homes.')}})}
function vDesign(h){const tr=S.trend[h.nb];return `<div class="card"><div class="row"><h3 style="flex:1">🎨 Design style</h3><small class="sub">Trending here: <b>${gDSG(tr).ic} ${gDSG(tr).n}</b></small></div><div class="chips">${DSG.map(d=>`<button class="chip ${h.dsg===d.k?'on':''}" data-a="dsg" data-v="${d.k}">${d.ic} ${d.n}</button>`).join('')}</div><p class="sub">Remodel 3 or more parts in one style. Match the trend and buyers pay 5% more. Any clear style adds 1%.</p></div>`}
function designDone(h){h.dmsg='';if(!h.dsg||(h.lt||0)<3||h.dsgD===h.dsg)return;const d=gDSG(h.dsg),tr=h.trAt||S.trend[h.nb],hit=tr===h.dsg;h.vb=(h.vb||0)+(hit?.05:.01);h.dsgD=h.dsg;h.col=d.col;h.trim=d.trim;
 h.dmsg=hit?`${d.ic} Your ${d.n.toLowerCase()} look is exactly what ${gNB(h.nb).n} buyers want: +5% value.`:`${d.ic} A clean ${d.n.toLowerCase()} look: +1% value. (Buyers here wanted ${gDSG(tr).n.toLowerCase()}.)`}

/* ================= v2.1: crew problems (a choice) ================= */
const CREWP=['The new tiles arrived cracked.','The electrician quit for a better-paying job.','A week of heavy rain flooded the site.','The city inspector wants changes to the plans.','A delivery truck took out the fence.'];
function crewRoll(h){if(S.offline)return;if(h.state!=='reno'||h.crewD||h.left<2||R()>.12)return;h.crewD=1;h.left+=2;h.total+=2;const c=r500(Math.max(800,(h.spent-h.paid*.02)*.035));queue({k:'crew',id:h.id,t:pick(CREWP),c})}

/* ================= v2.1: business opportunities ================= */
const SELL_INV=['Granite Peak Capital','Harlow & Finch Partners','Silverline Property Trust','Ironwood Holdings'];
function dealsTick(f){if(S.wk<8||(!f&&(S.dealWk>S.wk-10||R()>.06)))return;const D=[];
 if(S.lv>=3)D.push('mansion');
 const big=S.owned.length+S.dev.filter(d=>d.state!=='build').length;if(big>=4&&S.lv>=2)D.push('buyout');
 if(S.dev.some(d=>d.state==='plot'))D.push('plotbid');
 if(S.owned.some(h=>h.state!=='rent'&&h.state!=='reno'&&trueValue(h)>500000))D.push('film');
 if(S.dev.some(d=>['hotel','mall','office'].includes(d.t)&&(d.state==='done'||d.state==='rent')))D.push('chain');
 if(S.cash>40000&&!S.tipoff)D.push('tipoff');
 if(S.wk>15&&RVA().length)D.push('rivalsell');
 if(!D.length)return;S.dealWk=S.wk;const k=pick(D);let x={k:'deal',d:k};
 if(k==='mansion'){const nb=S.lv>=4?'ocean':'hill';x.nb=nb;x.who=pick(['a tech billionaire','a shipping heir','a retired movie mogul','a crypto founder'])}
 if(k==='buyout'){const v=S.owned.reduce((a,h)=>a+trueValue(h),0)+S.dev.filter(d=>d.state!=='build').reduce((a,d)=>a+devValue(d),0);x.amt=r500(v*1.05);x.who=pick(SELL_INV)}
 if(k==='plotbid'){const d=pick(S.dev.filter(d=>d.state==='plot'));x.id=d.id;x.amt=r500(landVal(d)*(1.3+R()*.15));x.who=pick(['A supermarket chain','A university','A hospital group','A big developer'])}
 if(k==='film'){const h=pick(S.owned.filter(h=>h.state!=='rent'&&h.state!=='reno'&&trueValue(h)>500000));x.id=h.id;x.amt=r500(trueValue(h)*.022)}
 if(k==='chain'){const d=pick(S.dev.filter(d=>['hotel','mall','office'].includes(d.t)&&(d.state==='done'||d.state==='rent')));x.id=d.id;x.amt=r500(devValue(d)*1.16);x.who=pick(['Grandview Hotels','Lumen Hospitality','Crestmark Retail','Northstar Offices'])}
 if(k==='tipoff'){x.nb=pick(unlockedNB()).id;x.amt=r500(Math.max(5000,netWorth()*.01))}
 if(k==='rivalsell'){const r=pick(RVA()),L=unlockedNB().filter(n=>rvFits(r,n.id));if(!L.length)return;x.rv=r.id;x.nb=pick(L).id}
 if(k==='rivalsell'&&!x.nb)return;queue(x)}
function dealText(x){const r=x.rv&&gRV(x.rv),dv=x.id&&S.dev.find(d=>d.id===x.id),hs=x.id&&S.owned.find(h=>h.id===x.id);const T={
 mansion:()=>['🏰','A billionaire must sell fast',`${x.who&&x.who[0].toUpperCase()+x.who.slice(1)} is leaving the country and wants a quiet sale of a big house in ${gNB(x.nb||'hill').n}, about 18% under value. Only you are being asked.`,'See the house','No thanks'],
 buyout:()=>['💼','Someone wants your whole empire',`${x.who} offers ${money(x.amt)} for every house and building you own that is not under construction. That is 5% above what they are worth. Your cash stays yours, and your loans get paid off.`,'Sell everything','Keep my empire'],
 plotbid:()=>['🏗️','Someone wants your land',`${x.who} offers ${money(x.amt)} for your plot at ${dv?dv.addr:'your land'}. That is well above its value.`,'Sell the land','Keep it'],
 film:()=>['🎬','A film studio wants your house',`A studio will pay ${money(x.amt)} to film a movie at ${hs?hs.addr:'your house'} this week. Film crews are not always careful with gardens.`,'Say yes','Say no'],
 chain:()=>['🏨','A big chain wants your building',`${x.who} offers ${money(x.amt)} for your ${dv&&dv.t?gBT(dv.t).n.toLowerCase():'building'}. That is 16% above what it is worth.`,'Sell it','Keep it'],
 tipoff:()=>['🕵️','A tip from city hall',`A planner says a new metro line is coming to ${gNB(x.nb||'rust').n}. Pay ${money(x.amt)} for the details and you can buy before prices rise. Tips like this are right about 7 times in 10.`,'Pay for the tip','Ignore it'],
 rivalsell:()=>['🤝',r?r.n+' needs cash':'A rival needs cash',r?`${r.e} ${r.n} is short of money and will sell you a freshly renovated house in ${gNB(x.nb||'rust').n} for 10% under value. Ready to sell or rent the same day.`:'','Buy it','No deal']};const f=T[x.d];return f?f():['💼','An offer','Someone wants to do business with you.','OK','No']}
function dealAccept(x){
 if(x.d==='mansion'){const h=genHouse(x.nb);COMP.forEach(c=>h.c[c.k]=Math.max(h.c[c.k],ri(55,80)));h.sq=Math.round(h.sq*1.5/10)*10;h.story=null;h.vb=0;h.tip=1;h.ask=r500(value(h,1)*.82);h.mot=1;h.billion=1;S.market.unshift(h);h.seen=1;return {k:'list',id:h.id}}
 if(x.d==='buyout'){let tot=0;S.owned.slice().forEach(h=>{S.debt=Math.max(0,S.debt-(h.loan||0));S.owned=S.owned.filter(y=>y!==h);addInf(h.nb,1)});S.dev.filter(d=>d.state!=='build').forEach(d=>{S.debt=Math.max(0,S.debt-(d.loan||0));S.dev=S.dev.filter(y=>y!==d)});
  S.cash+=x.amt;S.flips++;S.stat.sold++;S.stat.bigsale=1;paper('Mega deal!','The whole portfolio changes hands in one of the biggest sales the city has seen.','You received '+money(x.amt)+'. Time to start again, bigger.','💼');sfx('cash');confetti(120);return null}
 if(x.d==='plotbid'){const d=S.dev.find(y=>y.id===x.id);if(!d||d.state!=='plot')return toast('That land is no longer free.'),null;d.off={id:nid(),who:'Buyer',amt:x.amt,wk:S.wk};sellDev(d);return null}
 if(x.d==='film'){const h=S.owned.find(y=>y.id===x.id);S.cash+=x.amt;let t='🎬 Lights, camera, cash: '+money(x.amt)+'.';if(h&&R()<.3){h.c.garden=Math.max(10,h.c.garden-25);t+=' The crew trampled the garden.'}news(t);toast(t);return null}
 if(x.d==='chain'){const d=S.dev.find(y=>y.id===x.id);if(!d)return null;d.off={id:nid(),who:'A hotel and retail chain',amt:x.amt,wk:S.wk};sellDev(d);return null}
 if(x.d==='tipoff'){if(S.cash<x.amt)return toast('Not enough cash.'),null;S.cash-=x.amt;S.tipoff={nb:x.nb,wk:S.wk+ri(3,5),real:R()<.7};news('🕵️ You paid for a tip: a metro line for '+gNB(x.nb).n+'. Buy there before the news breaks.');UI.nb=x.nb;UI.tab='market';return null}
 if(x.d==='rivalsell'){const h=genHouse(x.nb);COMP.forEach(c=>{h.c[c.k]=ri(90,97);h.q[c.k]=1});h.iss=[];h.story=null;h.vb=0;const price=r500(trueValue(h)*.9);if(S.cash+maxLoan(price)<price+closing(price))return toast('You can\'t afford it right now.'),null;
  S.market.push(h);buy(h,price,S.cash<price+closing(price));h.renoDone=1;h.before={c:Object.fromEntries(COMP.map(c=>[c.k,ri(15,40)])),q:Object.fromEntries(COMP.map(c=>[c.k,0]))};const x2=rvState(x.rv);x2.w+=price*.1;news('🤝 You bought a renovated house from '+gRV(x.rv).n+'.');return {k:'mine',id:h.id}}}
function tipoffTick(){const t=S.tipoff;if(!t||S.wk<t.wk)return;S.tipoff=null;const n=gNB(t.nb);if(t.real){bump(t.nb,1.1);paper('Metro line for '+n.n+' confirmed','The rumours were true. Stations open in two years.','Prices in '+n.n+' jump 10%. Your tip paid off.','🚇')}else news('🕵️ The metro line for '+n.n+' was only a rumour. Some tips are wrong.')}

/* ================= v2.1: buy out rivals ================= */
const RVA=()=>RIVALS.filter(r=>!S.acq.some(a=>a.id===r.id));
const buyoutCost=x=>r500(x.w*.55);
const canBuyout=x=>S.lv>=4&&netWorth()>=x.w*2;
function buyout(id){const x=rvState(id),r=gRV(id),c=buyoutCost(x);if(!canBuyout(x))return toast('You need twice their net worth first.');if(S.cash<c)return toast('You need '+money(c)+' in cash.');
 S.cash-=c;S.acq.push({id,val:c,inc:Math.round(c*.065/52),wk:S.wk});x.pins.forEach(p=>p.mine=1);paper(r.n+' sells out','The '+r.st.toLowerCase()+' hands the keys, and the company, to you.','You now earn '+money(Math.round(c*.065/52))+' a week from their portfolio.',r.e);sfx('fanfare');confetti(140);save()}
const acqIncome=()=>S.acq.reduce((a,x)=>a+x.inc,0);

/* ================= v2.1: ambitions (endgame) ================= */
const AMB=[
 {k:'top',ic:'👑',n:'Richest in town',d:'Reach #1 on the Rich List.',ok:()=>richList()[0].id==='me',rew:250000},
 {k:'hood',ic:'🏘️',n:'Own the neighbourhood',d:'Own 8 houses or buildings in one area at the same time.',ok:()=>NB.some(n=>S.owned.filter(h=>h.nb===n.id).length+S.dev.filter(d=>d.nb===n.id).length>=8),rew:500000},
 {k:'hotel5',ic:'🏨',n:'Five-star hotel',d:'Finish a premium boutique hotel on Ocean Drive.',ok:()=>S.dev.some(d=>d.t==='hotel'&&d.ql&&d.nb==='ocean'&&d.state!=='build')||!!S.stat.hotel5,rew:1000000},
 {k:'sky',ic:'🌆',n:'Tallest in the city',d:'Finish a premium luxury tower on Ocean Drive.',ok:()=>S.dev.some(d=>d.t==='tower'&&d.ql&&d.nb==='ocean'&&d.state!=='build')||!!S.stat.sky,rew:3000000},
 {k:'street6',ic:'🏅',n:'Everybody knows your name',d:'Reach "Owns the street" in all six areas.',ok:()=>NB.every(n=>(S.inf[n.id]||0)>=25),rew:2000000},
 {k:'acq',ic:'🦈',n:'Last one standing',d:'Buy out all five rivals.',ok:()=>S.acq.length>=5,rew:5000000},
 {k:'bil',ic:'💎',n:'Billion-dollar empire',d:'Reach a net worth of 1 billion.',ok:()=>netWorth()>=1e9,rew:0}];
function ambCheck(){S.dev.forEach(d=>{if(d.state==='build')return;if(d.t==='hotel'&&d.ql&&d.nb==='ocean')S.stat.hotel5=1;if(d.t==='tower'&&d.ql&&d.nb==='ocean')S.stat.sky=1});
 AMB.forEach(a=>{if(!S.amb[a.k]&&a.ok()){S.amb[a.k]=S.wk;S.cash+=a.rew;news(a.ic+' Ambition complete: '+a.n+'!');queue({k:'amb',a:a.k})}})}
function vAmb(){const n=AMB.filter(a=>S.amb[a.k]).length;return `<div class="card"><div class="row"><h3 style="flex:1">🏆 Ambitions</h3><small class="sub">${n} of ${AMB.length}</small></div>${AMB.map(a=>`<div class="amb ${S.amb[a.k]?'dn':''}"><span class="ai">${S.amb[a.k]?a.ic:'🔒'}</span><div><b>${a.n}</b><small>${a.d}</small></div>${a.rew?`<b class="pos">${money(a.rew)}</b>`:'<b>👑</b>'}</div>`).join('')}</div>`}
function shAmb(s){const a=AMB.find(x=>x.k===s.a);return `<div class="center"><div style="font-size:64px">${a.ic}</div><small class="sub">Ambition complete</small><h2>${a.n}</h2><p class="sub">${a.d}</p>${a.rew?`<div class="big pos">+${money(a.rew,false)}</div>`:'<p><b>You built a billion-dollar empire. Legend.</b></p>'}</div><button class="btn go" data-a="close">Onwards</button>`}

/* ================= v2.1: dashboard ================= */
function weeklyIncome(){return S.owned.filter(h=>h.state==='rent').reduce((a,h)=>a+h.rent,0)+S.dev.filter(d=>d.state==='rent').reduce((a,d)=>a+devInc(d),0)+acqIncome()+lmkIncome()+sigInc()}
function vDash(){const pv=S.owned.reduce((a,h)=>a+trueValue(h),0)+S.dev.reduce((a,d)=>a+devValue(d),0)+lmkVal(),bld=S.dev.filter(d=>d.state==='build').length,stars=NB.reduce((a,n)=>a+inflLv(n.id),0);
 const T=[['Properties',S.owned.length+S.dev.length+(S.lmk||[]).length],['Portfolio value',money(pv)],['Weekly income',money(weeklyIncome())],['Building now',bld],['Lifetime profit',money(S.profit)],['Influence','★ '+stars+' of 18']];
 return `<div class="dash">${T.map(t=>`<div><small>${t[0]}</small><b>${t[1]}</b></div>`).join('')}</div>`}

/* ================= v2.1: sheets & clicks ================= */
function shDeal(x){const t=dealText(x);return `<div class="center"><div style="font-size:56px">${t[0]}</div><small class="sub">Business opportunity</small><h2>${esc(t[1])}</h2><p class="sub">${esc(t[2])}</p></div><div class="btns"><button class="btn alt" data-a="close">${t[4]}</button><button class="btn go" data-a="dealok">${t[3]}</button></div>`}
function shCrew(s){const h=S.owned.find(x=>x.id===s.id);if(!h)return head('Crew');return `<div class="center"><div style="font-size:52px">🦺</div><small class="sub">${esc(h.addr)}</small><h2>Trouble on site</h2><p class="sub">${esc(s.t)} The work will now take <b>2 weeks longer</b>.</p></div><div class="note">${st('fore')?'Lou\'s idea':'One option'}: pay the crew overtime and stay on schedule.</div><div class="btns"><button class="btn alt" data-a="close">Accept the delay</button><button class="btn go" data-a="crewpay" ${S.cash<s.c?'disabled':''}>Pay ${money(s.c)} overtime</button></div>`}
function v21click(a,v,s){
 if(a==='dealok'){const nx=dealAccept(s);UI.sheet=null;renderSheet();render();if(nx)openSheet(nx);else nextQueue();save();return 1}
 if(a==='crewpay'){const h=S.owned.find(x=>x.id===s.id);if(h&&h.state==='reno'&&S.cash>=s.c){S.cash-=s.c;h.spent+=s.c;h.left=Math.max(1,h.left-2);h.total=Math.max(h.left,h.total-2);toast('💪 Overtime paid. Back on schedule.')}closeSheet();return 1}
 if(a==='dsg'){const h=S.owned.find(x=>x.id===s.id);h.dsg=h.dsg===v?null:v;renderSheet();return 1}
 if(a==='buyout'){buyout(v);UI.sheet=null;renderSheet();render();nextQueue();return 1}
 return 0}

const _startReno=startReno;startReno=function(h){_startReno(h);if(h.state==='reno')h.trAt=S.trend[h.nb]};
