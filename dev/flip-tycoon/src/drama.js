/* =====================================================================
   v2.3: systems that talk to each other
   duels · gallery · scenarios · legacy · emergent links · dramatic choices
   ===================================================================== */

/* ---------- legacy (prestige), stored outside the save ---------- */
let META={runs:0,pts:0,perks:{}};try{META=Object.assign(META,JSON.parse(localStorage.getItem('flipLegacy'))||{})}catch(e){}
const saveMeta=()=>{try{localStorage.setItem('flipLegacy',JSON.stringify(META))}catch(e){}};
const legLv=k=>(META.perks&&META.perks[k])||0;
const PERKS=[{k:'cash',ic:'💵',n:'Family money',d:'Start every new city with an extra $60k per level.',max:3,c:1},{k:'crew',ic:'👷',n:'Loyal crew',d:'Start with one more crew per level.',max:2,c:2},
 {k:'trust',ic:'🤝',n:'Famous name',d:'Sellers take 2% less per level.',max:3,c:2},{k:'inf',ic:'🏅',n:'Old friends',d:'Start as a "Known name" in Rust Row and Maple Heights.',max:1,c:1},{k:'scout',ic:'🔍',n:'Sharp eye',d:'You spot hidden problems on every listing without an inspection.',max:1,c:3}];
const ROMAN=['','I','II','III','IV','V','VI','VII','VIII','IX','X'];
const lpts=()=>1+Math.min(6,Math.floor(netWorth()/5e7))+AMB.filter(a=>S.amb[a.k]).length;
const _fresh=fresh;fresh=function(c){const s=_fresh(c);s.cash+=60000*legLv('cash');s.crews+=legLv('crew');if(legLv('inf')){s.inf.rust=5;s.inf.maple=5}s.legacy=META.runs;return s};
const _addStory3=addStory;addStory=function(h){_addStory3(h);if(legLv('scout'))h.iss.forEach(i=>i.known=1)};
function vLegacy(){if(S.lv<6&&!META.runs)return '';const pts=META.pts;
 return `<div class="card leg"><div class="row"><h3 style="flex:1">🌟 Legacy${META.runs?' '+ROMAN[Math.min(10,META.runs)]:''}</h3>${pts?`<span class="tag ylw">${pts} point${pts>1?'s':''} to spend</span>`:''}</div>
 ${S.lv>=6?`<p class="sub">You've conquered ${esc(S.city.n)}. Start again in a brand-new city and keep permanent advantages. You'll earn <b>${lpts()} legacy point${lpts()>1?'s':''}</b> now (more for a bigger fortune and more Ambitions).</p><button class="btn go" data-a="legask">Start a legacy in a new city</button>`:'<p class="sub">Your legacy advantages carry into every new city.</p>'}
 <button class="btn alt" data-a="perks">See legacy advantages</button></div>`}
function shLegAsk(){return head('🌟 Start a legacy?')+`<div class="card"><p class="sub">You leave ${esc(S.city.n)} as a legend. Your houses, buildings and money stay behind. You take <b>${lpts()} legacy point${lpts()>1?'s':''}</b> to spend on permanent advantages, plus a new title.</p></div><div class="btns"><button class="btn alt" data-a="close">Not yet</button><button class="btn go" data-a="leggo">Start fresh</button></div>`}
function shPerks(){return head('🌟 Legacy advantages',META.pts?`You have ${META.pts} point${META.pts>1?'s':''} to spend.`:'Earn points by reaching the top rank and starting a legacy.')+PERKS.map(p=>{const l=legLv(p.k),full=l>=p.max;
 return `<div class="card"><div class="row"><div style="font-size:26px">${p.ic}</div><div style="flex:1"><b>${p.n}</b>${l?` <span class="tag grn">Level ${l}</span>`:''}<p class="sub">${p.d}</p></div>${full?'<span class="tag ylw">Max</span>':`<button class="btn sm" data-a="perk" data-v="${p.k}" ${META.pts<p.c?'disabled':''}>Get<small>${p.c} pt${p.c>1?'s':''}</small></button>`}</div></div>`}).join('')+'<button class="btn" data-a="close">Done</button>'}
function buyPerk(k){const p=PERKS.find(x=>x.k===k);if(!p||legLv(k)>=p.max||META.pts<p.c)return;META.pts-=p.c;META.perks[k]=legLv(k)+1;saveMeta();
 if(S.wk<=2&&!S.stat.sold){if(k==='cash')S.cash+=60000;if(k==='crew')S.crews++;if(k==='inf'){S.inf.rust=Math.max(5,S.inf.rust||0);S.inf.maple=Math.max(5,S.inf.maple||0)}}sfx('fanfare');save()}
function startLegacy(){META.pts+=lpts();META.runs++;saveMeta();const cur=S.cur,asst=S.asst,day=S.day;S=fresh(cur);S.asst=asst;S.day=day;syncWorld();refill();conTick();save();UI.tab='market';UI.nb='all'}

/* ---------- starting scenarios ---------- */
const SCEN=[{k:'classic',ic:'🔑',n:'Classic',d:'$60k and a dream.'},{k:'inherit',ic:'🏚️',n:'The inheritance',d:'Your great-aunt left you a wreck in Rust Row and $25k.'},
 {k:'loan',ic:'🏦',n:'Fast start',d:'$140k in cash, but you owe the bank $90k at 8.5%.'},{k:'shark',ic:'🦈',n:'Shark town',d:'Hard. $40k, and your rivals start 50% richer and hungrier.'}];
function setScen(k){const keep={cur:S.cur,city:S.city,asst:S.asst,day:S.day,cast:S.cast,ids:S.rv.map(x=>x.id),tier:S.tier};S=fresh(keep.cur);Object.assign(S,{city:keep.city,asst:keep.asst,day:keep.day,cast:keep.cast,tier:keep.tier||0});S.rv=keep.ids.map(id=>({id,w:gRV(id).w0,buys:0,pins:[]}));syncWorld();refill();conTick();S.scen=k;
 if(k==='inherit'){S.cash-=35000;const h=genHouse('rust',{wreck:1});Object.assign(h,{paid:0,spent:0,bought:1,before:{c:{...h.c},q:{...h.q}},state:'own',tasks:[],seller:'Great-aunt Mabel',why:'Left to you in her will.'});S.owned.push(h)}
 if(k==='loan'){S.cash+=80000;S.debt=90000;S.rate=.085}
 if(k==='shark'){S.cash-=20000;S.rv.forEach(x=>x.w*=1.5);S.hard=1}
 save()}
function vScen(){if(S.wk>1||S.stat.bought||S.stat.sold)return '';const cur=S.scen||'classic';return `<div class="card"><h3>How do you want to start?</h3>${SCEN.map(x=>`<button class="opt ${cur===x.k?'on':''}" data-a="scen" data-v="${x.k}"><b>${x.ic} ${x.n}</b><small>${x.d}</small></button>`).join('')}</div>`}

/* ---------- makeover gallery ---------- */
const _sell3=sell;sell=function(h,o){const snap=h.renoDone&&h.before?{id:h.id,nb:h.nb,sty:h.sty,col:h.col,trim:h.trim,rc:h.rc,seed:h.seed,sq:h.sq,addr:h.addr,sc:h.mks||0,b:JSON.parse(JSON.stringify(h.before)),a:{c:{...h.c},q:{...h.q}},wk:S.wk}:null;
 const f0=S.flips;_sell3(h,o);if(snap&&S.flips>f0){snap.profit=S.log[0]?S.log[0].profit:0;S.gal=S.gal||[];S.gal.unshift(snap);S.gal=S.gal.slice(0,24)}};
function vGallery(){const G=S.gal||[];return `<div class="card"><div class="row"><h3 style="flex:1">🖼️ Makeover gallery</h3><small class="sub">${G.length} flip${G.length!==1?'s':''}</small></div>${G.length?`<div class="gal">${G.map(g=>`<button data-a="gal" data-v="${g.id}" aria-label="${esc(g.addr)}"><div class="pic">${houseSVG(g,{c:g.a.c,q:g.a.q,k:'gt'})}</div><small>${g.sc?'★'.repeat(starOf(g.sc)[1])+' ':''}${esc(g.addr)}</small><b class="${g.profit>=0?'pos':'neg'}">${g.profit>=0?'+':''}${money(g.profit)}</b></button>`).join('')}</div>`:'<p class="sub">Every house you renovate and sell lands here, with its before and after.</p>'}</div>`}
function shGal(s){const g=(S.gal||[]).find(x=>x.id==s.id);if(!g)return head('Gallery');
 return head('🖼️ '+esc(g.addr),gNB(g.nb).n+' · '+gST(g.sty).n+' · sold in week '+g.wk)+`<div class="ba"><div>${houseSVG(g,{c:g.b.c,q:g.b.q,k:'gb'})}</div><div class="af">${houseSVG(g,{c:g.a.c,q:g.a.q,k:'ga'})}</div><span class="lb" style="left:8px">BEFORE</span><span class="lb" style="right:8px">AFTER</span><div class="hd"></div></div><p class="sub center">Drag across the picture to compare.</p><div class="card center"><small class="sub">Profit on this flip</small><div class="big ${g.profit>=0?'pos':'neg'}">${g.profit>=0?'+':''}${money(g.profit,false)}</div></div><button class="btn" data-a="close">Back</button>`}

/* ---------- rival duels ---------- */
const sh1=r=>r.n.split(' ')[0]==='The'?'the '+r.n.split(' ').slice(-1)[0]:r.n.replace(/".*?" /,'').split(' ')[0];
function duelText(d){const r=gRV(d.rv);return ({steal:`Snatch ${d.n} houses ${sh1(r)} wants (marked 👀) before ${sh1(r)} buys ${d.n} from the Market. You have 20 weeks.`,
 profit:`Make more profit than ${sh1(r)} over the next 26 weeks.`,area:`Be the first to own ${d.n} properties in ${gNB(d.nb).n}. ${sh1(r)} is buying there too. You have 20 weeks.`,flips:`Be the first to sell ${d.n} houses. You have 20 weeks.`})[d.k]}
function duelChat(d){const B=money(d.bet),nb=gNB(d.nb).n,W=d.k==='profit'?26:20,P=(k,a)=>pickNR(k+d.k,a);
 const open=P('do',["Let's make this interesting.","Bored? I've got a proposal.","Fancy a little bet?","Time to settle this properly.","I've been watching you. Let's play.","You and me. A little competition."]);
 const close=P('dc',[`Loser pays the winner ${B}. Deal?`,`${B} says I win. You in?`,`Winner takes ${B}. Scared?`,`Stakes: ${B}. Shake on it?`,`${B} on the table. Your move.`]);
 const L={steal:[`I've got my eye on ${d.n} houses on the Market. Marked them 👀 so you know which ones.`,`Snatch them before I buy ${d.n} myself. You've got ${W} weeks.`],
 profit:[`Whoever makes more profit in the next ${W} weeks wins.`],
 area:[`${nb} is getting crowded. One of us has to own it.`,`First to hold ${d.n} properties there wins. I'm already buying.`],
 flips:[P('df',["Let's see how fast you really are.","Talk is cheap. Speed isn't.","I say I'm the faster flipper. Prove me wrong."]),`First to sell ${d.n} houses wins. ${W} weeks on the clock.`]}[d.k];
 return [open,...L,close,{card:`<span>⚔️</span><div><b>Duel</b><small>${esc(duelText(d))}</small></div><b class="stk">${B}</b>`}]}
function duelOffer(){if(S.duel||S.wk<16||(S.duelWk||0)>S.wk-24||R()>.14)return;const me=Math.max(60000,netWorth()),c=RVA().filter(r=>{const w=rvState(r.id).w;return w<me*4&&w>me*.2});const r=c.find(x=>x.id===S.nem)||pick(c);if(!r)return;
 const x=rvState(r.id),k=pick(['steal','profit','area','flips']),nb=favNB()||pick(unlockedNB()).id,have=S.owned.filter(h=>h.nb===nb).length+S.dev.filter(q=>q.nb===nb).length;
 const d={rv:r.id,k,nb,bet:r500(Math.max(5000,me*.05)),c:0,rc:0,until:S.wk+(k==='profit'?26:20),p0:S.profit,w0:x.w,f0:S.flips,s0:S.stat.steal,b0:x.mb||0,a0:have,n:k==='steal'?2:k==='area'?Math.max(3,have+2):k==='flips'?3:0};
 if(tell('duel',0,{av:r.e,col:r.col,who:r.n,role:'Rival · '+r.st,t:`"Let's make this interesting." ${duelText(d)} Winner takes ${money(d.bet)} from the loser.`,msgs:duelChat(d),ops:[["You're on. 🤝",'yes'],['Not this time.','no']],duel:d}))S.duelWk=S.wk}
function duelProg(){const d=S.duel;if(!d)return;const x=rvState(d.rv);if(!x)return;
 if(d.k==='profit'){d.c=Math.round(S.profit-d.p0);d.rc=Math.round(Math.max(0,x.w-d.w0)*.55)}
 else if(d.k==='area')d.c=S.owned.filter(h=>h.nb===d.nb).length+S.dev.filter(q=>q.nb===d.nb).length;
 else if(d.k==='flips')d.c=S.flips-d.f0;
 else if(d.k==='steal'){d.c=S.stat.steal-d.s0;d.rc=(x.mb||0)-d.b0}}
function duelTick(){const d=S.duel;if(!d)return;if(!rvState(d.rv)||S.acq.some(a=>a.id===d.rv)){S.duel=null;return}
 if(d.k==='area'&&R()<.17)d.rc++;if(d.k==='flips'&&R()<.2)d.rc++;duelProg();
 let res=null;if(d.k!=='profit'){if(d.c>=d.n)res='win';else if(d.rc>=d.n)res='lose'}if(!res&&S.wk>=d.until)res=d.k==='profit'?(d.c>d.rc?'win':'lose'):'lose';if(res)duelEnd(res)}
function duelEnd(res){const d=S.duel,x=rvState(d.rv),r=gRV(d.rv);S.duel=null;
 if(res==='win'){S.cash+=d.bet;x.w=Math.max(r.w0*.5,x.w-d.bet);S.stat.duels=(S.stat.duels||0)+1;heatAdd(d.rv,3);news('⚔️ You won your duel against '+r.n+'. +'+money(d.bet)+'.');
  tell('duelres',0,{av:r.e,col:r.col,who:r.n,role:'Duel won',t:`You won! ${r.n} pays you ${money(d.bet)}. ${pickNR('dw'+d.rv,DUELWIN)}`,ops:[['Pay up','ok']],force:1,win:1})}
 else{S.cash-=d.bet;x.w+=d.bet;heatAdd(d.rv,1);news('⚔️ You lost your duel against '+r.n+'. −'+money(d.bet)+'.');
  tell('duelres',0,{av:r.e,col:r.col,who:r.n,role:'Duel lost',t:`${r.n} won the duel and takes ${money(d.bet)}. ${pickNR('dl'+d.rv,DUELLOSE.concat(r.say))}`,ops:[['Next time','ok']],force:1})}}
function vDuel(){const d=S.duel;if(!d)return '';duelProg();const r=gRV(d.rv),left=d.until-S.wk,tot=d.k==='profit'?Math.max(1,d.c,d.rc):d.n;
 return `<div class="card duel" style="--c:${r.col}"><div class="row"><span class="sav sm" style="background:${r.col}">${r.e}</span><div style="flex:1"><b>⚔️ Duel with ${esc(r.n)}</b><small class="sub">${wkT(left)} left ${rtc(left)} · winner takes ${money(d.bet)}</small></div></div><p class="sub">${esc(duelText(d))}</p>
 <div class="dv"><small>You</small><div class="bar"><i style="width:${Math.min(100,Math.max(0,d.c)/tot*100)}%;background:var(--lawn)"></i></div><b>${d.k==='profit'?money(d.c):d.c}</b></div>${d.k!=='area'?`<div class="dv"><small>${esc(sh1(r))}</small><div class="bar"><i style="width:${Math.min(100,d.rc/tot*100)}%;background:${r.col}"></i></div><b>${d.k==='profit'?money(d.rc):d.rc}</b></div>`:''}</div>`}

/* ---------- oversupply: too many new buildings in one area ---------- */
const recentB=nb=>(S.bh||[]).filter(b=>b.nb===nb&&S.wk-b.wk<52).length;
const supMul=nb=>Math.max(.7,1-.06*Math.max(0,recentB(nb)-1));
function supNote(nb){const r=recentB(nb);return r>=1?`<div class="note${r>=2?' bad':''}">🏗️ ${r} new building${r>1?'s':''} finished in ${gNB(nb).n} in the last year. ${r>=2?'Buyers have plenty of choice, so buildings there are worth '+Math.round((1-supMul(nb))*100)+'% less right now.':'One more and buyers start to have too much choice. Spread out to keep prices high.'}</div>`:''}

/* ---------- emergent links ---------- */
const LIFT={home:.005,villa:.01,apt:.01,mall:.02,hotel:.025,office:.015,tower:.03};
const _buildTick=buildTick;buildTick=function(d){const was=d.state;_buildTick(d);if(was==='build'&&d.state==='done'){S.bh=(S.bh||[]).filter(b=>S.wk-b.wk<52);S.bh.push({nb:d.nb,wk:S.wk});if(recentB(d.nb)>=3)news('🏗️ '+gNB(d.nb).n+' is filling up with new buildings. Values there are softening.');const l=LIFT[d.t]*(d.ql?1.5:1);bump(d.nb,1+l);news('📈 Your new '+gBT(d.t).n.toLowerCase()+' lifts '+gNB(d.nb).n+'. Prices there rise '+(l*100).toFixed(1)+'%.');
 if(['villa','hotel','tower'].includes(d.t)&&!S.vip){S.vip={nb:d.nb,until:S.wk+12};news('⭐ Celebrities are noticing '+gNB(d.nb).n+'. List a house there with 3+ luxury upgrades and one might bite.')}}};
const _queue2=queue;queue=function(x){_queue2(x);if(x.k==='lost'&&x.nb&&S.lv>=2&&R()<.45){const p=genPlot(x.nb);p.lot=Math.round(p.lot*.7/1000)*1000||5000;p.ask=r500(p.lot*gNB(p.nb).ppsf*S.mkt[p.nb]*.11*.85);p.next=x.addr;S.plots.unshift(p);news('📐 The empty lot next door to '+x.addr+' just came up for sale. Build something better than '+gRV(x.rv).n.split(' ').slice(-1)[0]+'\'s house.')}};

/* ---------- dramatic choices ---------- */
function dramaTick(){
 const d=S.dev.find(q=>q.state==='build'&&q.prog>=1&&!q.her);if(d&&R()<.035){d.her=1;tell('her',0,{must:1,force:1,av:'🏺',col:'#8C6A3F',who:'Your site foreman',role:d.addr+', '+gNB(d.nb).n,t:'The diggers just hit 200-year-old stone foundations under your site. If you report it, the city will want to study it. If you keep digging, nobody needs to know... probably.',ops:[['Report it','rep'],['Keep digging','dig']],id:d.id})}
 if(S.nem&&S.lv>=2&&(!S.sabWk||S.wk-S.sabWk>40)&&R()<.03){const r=gRV(S.nem),x=rvState(S.nem),c=r500(Math.max(10000,x.w*.02));S.sabWk=S.wk;tell('sab',0,{force:1,av:'🕶️',col:'#2B2B2B',who:'Mr. Gray',role:'A man in a grey coat',t:`"I hear ${r.n} is giving you trouble. For ${money(c)}, their next project gets... complicated. Nobody will ever know."`,ops:[['Do it','yes'],['Walk away','no']],c})}
 const h=S.owned.find(q=>q.state!=='rent'&&!q.hist);if(h&&R()<.012){h.hist=1;h.vb=(h.vb||0)+.15;paper('Hidden gem on '+h.addr.replace(/^\d+ /,''),'Records show '+h.addr+' was designed by a celebrated architect. It joins the historic register.','Your house there is now worth 15% more.','🏛️')}}
function dramaAct(s,v){
 if(s.arc==='her'){const d=S.dev.find(q=>q.id===s.id);if(!d)return;
  if(v==='rep'){S.stat.herRep=(S.stat.herRep||0)+1;d.wk+=3;const g=r500(d.cost*.03);S.cash+=g;addInf(d.nb,5);paper('Lost village found under building site','Archaeologists thank the developer who stopped work to report it.','You got a '+money(g)+' heritage grant. Work resumes 3 weeks later.','🏺')}
  else if(R()<.35){const f=r500(d.cost*.08);S.cash-=f;S.inf[d.nb]=Math.max(0,(S.inf[d.nb]||0)-5);paper('Developer bulldozed history','Inspectors found ancient ruins destroyed at '+d.addr+'.','You were fined '+money(f)+' and your name in '+gNB(d.nb).n+' took a hit.','🚨')}else news('🤫 Work carried on at '+d.addr+'. Nobody noticed.')}
 if(s.arc==='sab'){const r=gRV(S.nem),x=S.nem&&rvState(S.nem);if(v==='yes'&&x){if(S.cash<s.c)return toast('Not enough cash.');S.cash-=s.c;x.w*=.9;heatAdd(S.nem,4);
  if(R()<.3){S.cash-=s.c;unlockedNB().forEach(n=>S.inf[n.id]=Math.max(0,(S.inf[n.id]||0)-3));paper('Sabotage scandal!','A man in a grey coat talked. Your name is in every paper.','You paid a '+money(s.c)+' fine and lost standing in every area.','🕶️')}else news('🕶️ '+r.n+'\'s latest project hit mysterious delays.')}
  else if(v==='no'){S.stat.sabNo=(S.stat.sabNo||0)+1;const f=favNB();if(f)addInf(f,1);news('😇 You sent Mr. Gray away.')}}}

/* ---------- weekly tick, clicks ---------- */
function v23Tick(){duelOffer();duelTick();dramaTick()}
function v23click(a,v,s){
 if(a==='sto'&&s&&(s.arc==='duel'||s.arc==='her'||s.arc==='sab'||s.arc==='duelres')){if(s.arc==='duel'&&v==='yes'){S.duel=s.duel;S.duel.until=S.wk+(s.duel.k==='profit'?26:20);S.duel.p0=S.profit;S.duel.f0=S.flips;S.duel.s0=S.stat.steal;S.duel.b0=rvState(s.duel.rv).mb||0;S.duel.w0=rvState(s.duel.rv).w;news('⚔️ Duel on with '+gRV(s.duel.rv).n+'.')}
  if(s.arc==='her'||s.arc==='sab')dramaAct(s,v);UI.sheet=null;renderSheet();render();nextQueue();save();return 1}
 if(a==='scen'){setScen(v);UI.sheet={k:'welcome'};renderSheet();render();return 1}
 if(a==='gal'){openSheet({k:'gal',id:+v});return 1}
 if(a==='legask'){openSheet({k:'legask'});return 1}
 if(a==='leggo'){startLegacy();UI.sheet=null;renderSheet();render();openSheet({k:'perks'});return 1}
 if(a==='perks'){openSheet({k:'perks'});return 1}
 if(a==='perk'){buyPerk(v);renderSheet();render();return 1}
 return 0}
const FX2=s=>s.k==='story'&&s.arc==='duelres'&&s.win?90:0;
