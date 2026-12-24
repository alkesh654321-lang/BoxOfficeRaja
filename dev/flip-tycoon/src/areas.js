/* ===== v3.8 Neighbourhood stages and chains of consequences =====
   Each area climbs Neglected → Early development → Growing → Luxury.
   Your finished renovations (+1) and buildings (+3) push it; rivals' flips help a little (+0.25).
   Each step up: prices rise, the paper reports it, and investors pour in for 8 weeks.
   Before Luxury, residents protest rising rents and you choose: luxury, affordable homes, or later.
   Luxury: richer prices, angrier locals, and a council levy may follow.
   Affordable homes: costs money now, earns local respect and tip-offs on cheap houses. */
const AST=[{n:'Neglected',ic:'🏚️',d:'Boarded-up houses and empty shops. Prices are low and bargains are everywhere.'},
 {n:'Early development',ic:'🔨',d:'Renovators are moving in and a few cafés have opened. Prices are starting to move.'},
 {n:'Growing',ic:'🌱',d:'New shops, busy streets and better-off buyers. Prices are climbing.'},
 {n:'Luxury',ic:'💎',d:'Boutiques, hotels and wealthy buyers. The premium market.'}];
const ASTP=[0,6,16,30],AST0={rust:0,old:4,maple:7,lake:8,hill:17,ocean:17};
function astInit(){S.ast=S.ast||{};NB.forEach(n=>{if(!S.ast[n.id]){const p=AST0[n.id]!=null?AST0[n.id]:6;S.ast[n.id]={p,st:astStageOf(p),mine:0}}})}
function astStageOf(p,a){let s=0;for(let i=1;i<ASTP.length;i++)if(p>=ASTP[i])s=i;if(s===3&&a&&!a.ch)s=2;return s}
function astG(nb){astInit();return S.ast[nb]}
function astFrac(a){if(a.st>=3)return 1;const lo=ASTP[a.st],hi=a.st===2?27:ASTP[a.st+1];return clamp((a.p-lo)/(hi-lo),0,1)}
function astAdd(nb,v,why){const a=astG(nb);if(!a)return;a.p+=v;if(why==='me')a.mine+=v;astCheck(nb)}
function astCheck(nb){const a=astG(nb),n=gNB(nb).n;
 if(a.st<2&&a.p>=ASTP[a.st+1]){a.st++;const A=AST[a.st];bump(nb,1.06);S.influx=S.influx||{};S.influx[nb]=S.wk+8;
  paper(`${n} enters a new chapter`,`${A.ic} ${A.n}. ${A.d}`,`Prices in ${n} jump 6%. Investors are pouring in for the next 8 weeks, so expect more competition there.`,A.ic);S.stat.astUp=(S.stat.astUp||0)+1;return}
 if(a.st===2&&a.p>=27&&!a.ch&&S.wk>=(a.ask||0))astProtest(nb)}
const LEADERS=['Maria Okonkwo','Tom Fairley','Grace Liu','Samuel Brandt','Nadia Haddad','Frank Delgado','Ruth Abernathy','Kofi Mensah'];
function astProtest(nb){const a=astG(nb),n=gNB(nb).n,who=a.lead||(a.lead=LEADERS[Math.floor(R()*LEADERS.length)]),cost=astAffCost(nb);
 if(tell('ast',0,{av:'📣',col:'#7A4E2D',who,role:`Residents' association, ${n}`,msgs:[pickNR('astp',[`I'll be straight with you. Rents in ${n} are going up faster than people can pay.`,`My neighbours of thirty years are being priced out of ${n}.`,`We've noticed you buying up ${n}. People are scared.`]),
  `You're one of the biggest owners here now. What happens next is partly your call.`,`Will you help keep homes affordable, or turn this into another playground for the rich?`,
  {card:`<span>🏘️</span><div><b>${n}${/s$/.test(n)?"'":"'s"} future</b><small>💎 Luxury: prices +8%, but locals turn against you.<br>🏡 Affordable homes: ${money(cost)} now, prices +3%, locals back you and tip you off on cheap houses.</small></div>`}],
  ops:[['💎 Go luxury.','lux'],[`🏡 Fund affordable homes (${money(cost)}).`,'aff'],[(a.later||0)>=2?'Let me think… (developers will decide)':'Let me think about it.','later']],nb,force:1}))a.ask=S.wk+8}
function astAffCost(nb){const L=S.market.filter(h=>h.nb===nb&&!h.auc);const avg=L.length?L.reduce((s,h)=>s+h.ask,0)/L.length:gNB(nb).ppsf*1400;return r500(avg*.6)}
function astChoose(nb,c){const a=astG(nb),n=gNB(nb).n;
 if(c==='later'){a.later=(a.later||0)+1;if(a.later>=3){news('🏗️ You kept them waiting, so the developers decided for you.');c='lux'}else{a.ask=S.wk+8;toast('🕰️ '+(a.lead||'They')+' will ask again in a couple of months.'+(a.later===2?' Next time, the developers decide.':''));return}}
 if(c==='aff'){const cost=astAffCost(nb);if(S.cash<cost){toast('Not enough cash yet. They\'ll ask again soon.');a.ask=S.wk+6;return}S.cash-=cost;a.ch='aff';a.p=Math.max(a.p,30);a.st=3;bump(nb,1.03);addInf(nb,4);a.tipAt=S.wk+4;
  paper(`${n} keeps its soul`,`Thanks to your money, new affordable homes are going up alongside the boutiques.`,`Locals love you. Expect tip-offs on cheap houses in ${n}.`,'🏡');S.stat.astAff=(S.stat.astAff||0)+1;return}
 a.ch='lux';a.p=Math.max(a.p,30);a.st=3;bump(nb,1.08);S.inf[nb]=Math.max(0,(S.inf[nb]||0)-3);a.levyAt=S.wk+8+Math.floor(R()*16);
 paper(`${n} goes luxury`,`Boutique hotels and designer stores are moving in. Protest signs are going up on the old streets.`,`Prices in ${n} jump 8%. Locals aren't happy with you.`,'💎');S.stat.astLux=(S.stat.astLux||0)+1}
/* lasting effects */
function astTick(){astInit();const now=S.wk;
 S.dev.forEach(d=>{if(d.state==='done'&&!d.astC){d.astC=1;astAdd(d.nb,3,'me')}});
 Object.entries(S.ast).forEach(([nb,a])=>{a.p+=.01;astCheck(nb);
  if(a.ch==='aff'&&now>=(a.tipAt||0)&&unlockedNB().some(x=>x.id===nb)){a.tipAt=now+6;const h=genHouse(nb);h.ask=r500(value(h,1)*.82);h.tip=1;h.mot=1;S.market.unshift(h);news(`🏡 A grateful local in ${gNB(nb).n} tipped you off: ${h.addr} is for sale below market.`)}
  if(a.ch==='lux'&&a.levyAt&&now>=a.levyAt){a.levyAt=0;if(R()<.5){const v=S.owned.filter(h=>h.nb===nb).reduce((s,h)=>s+value(h),0)+S.dev.filter(d=>d.nb===nb&&d.state==='done').reduce((s,d)=>s+(d.val||0),0),tax=r500(v*.015);
   if(tax>0){S.cash-=tax;paper(`Council slaps levy on ${gNB(nb).n} luxury`,`After months of protests, owners of luxury property pay a one-off levy.`,`You paid ${money(tax)}.`,'🏛️')}}else news(`🏛️ The council debated a luxury levy for ${gNB(nb).n}, but it failed. Phew.`)}});
 if(S.influx)Object.entries(S.influx).forEach(([nb,until])=>{if(now>until){delete S.influx[nb];return}S.market.forEach(h=>{if(h.nb!==nb||h.rv||h.auc||h.tip||R()>.25)return;const c=S.rv.filter(x=>actOK(x.id)&&rvFits(gRV(x.id),nb));if(!c.length)return;const x=c[Math.floor(R()*c.length)];h.rv=x.id;h.rvWk=S.wk+1;h.rvAmt=r500(h.ask*(.95+R()*.05))})})}
const _revAddA=revAdd;revAdd=function(nb){_revAddA(nb);astAdd(nb,1,'me')};
const _agTakeAs=agTake;agTake=function(x,h,price,how){const nb=h.nb,ok=_agTakeAs.apply(this,arguments);if(ok)astAdd(nb,.25,'rv');return ok};
const _nextWeekAs=nextWeek;nextWeek=function(){_nextWeekAs();try{astTick()}catch(e){reportErr(e)}};
const _storyActAs=storyAct;storyAct=function(s,a){if(s.arc==='ast'&&s.nb){astChoose(s.nb,a);return null}return _storyActAs(s,a)};
/* 3D city grows with the stages */
if(typeof c3dens==='function'){c3dens=function(nb){const a=astG(nb);return clamp([.3,.5,.7,.88][a.st]+astFrac(a)*.17,.25,.97)};
 c3stage=function(d){const s=d<.5?0:d<.7?1:d<.88?2:3;return [AST[s].ic+' '+AST[s].n,AST[s].d]}}
/* City tab card */
function vAreas(){astInit();const L=unlockedNB();return `<div class="card"><h3>🏘️ Neighbourhoods</h3><p class="sub">Your renovations and buildings push an area up. Each step raises prices and brings in investors.</p>${L.map(n=>{const a=astG(n.id),A=AST[a.st],f=Math.round(astFrac(a)*100),nx=a.st<3?AST[a.st+1]:null,inf=S.influx&&S.influx[n.id];
 return `<div class="arow"><div class="row"><span style="font-size:22px">${A.ic}</span><div style="flex:1"><b>${n.n}</b><small>${A.n}${a.ch==='aff'?' · 🏡 Affordable homes':a.ch==='lux'?' · 💎 Went luxury':''}${inf?' · 📈 Investors arriving':''}</small></div><small class="sub">You: ${Math.round(a.mine)}</small></div>${nx?`<div class="bar" style="margin-top:6px"><i style="width:${f}%;background:${a.st===2&&a.p>=27?'var(--gold)':'var(--lawn)'}"></i></div><small class="sub">${a.st===2&&a.p>=27&&!a.ch?'📣 Residents want a word with you':f+'% of the way to '+nx.n}</small>`:''}</div>`}).join('')}</div>`}
const _vCityAs=vCity;vCity=function(){return _vCityAs()+vAreas()};
const _vMarketAs=vMarket;vMarket=function(){const h=_vMarketAs(),nb=UI.nb;if(!nb||nb==='all'||!S.influx||!S.influx[nb])return h;return `<div class="note">📈 Investors are pouring into <b>${gNB(nb).n}</b> for ${Math.max(1,S.influx[nb]-S.wk)} more weeks. Good houses here will go fast.</div>`+h};
