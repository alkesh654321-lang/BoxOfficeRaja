/* ================= v2: rivals ================= */
const RALL=[
 {id:'twins',tier:1,n:'The Okafor Twins',e:'🔨',col:'#D9722B',st:'Wreck hunters',d:'They buy the worst house on the street and fix it over a weekend.',nbs:['rust','maple','old'],w0:90000,cap:650000,g:.024,agg:.45,
  say:['"Ha! Slow hands, slow money."','"We were going to buy that one anyway."','"Nice work. We\'ll do the next one faster."']},
 {id:'dana',tier:2,n:'Dana Whitlock',e:'🏘️',col:'#2F7FB5',st:'Landlord queen',d:'She never sells. She buys family homes and rents them out forever.',nbs:['maple','old','lake'],w0:230000,cap:2200000,g:.017,agg:.5,
  say:['"Flipping is a hobby. Rent is a business."','"Every house you sell, I would have kept."','"My tenants love me. Do yours?"']},
 {id:'sophie',tier:3,n:'Sophie Lindqvist',e:'📐',col:'#7B52C1',st:'Design flipper',d:'An architect turned flipper. Her kitchens make buyers cry.',nbs:['old','lake','hill'],w0:420000,cap:4800000,g:.016,agg:.6,
  say:['"Cute kitchen. Mine have marble."','"Good bones, bad taste. I\'ll take it."','"Design sells. Remember that."']},
 {id:'vic',tier:4,n:'Victoria Vance',e:'💎',col:'#B8336A',st:'Luxury queen',d:'Only the best addresses. Only the best marble.',nbs:['lake','hill','ocean'],w0:1100000,cap:11000000,g:.014,agg:.7,
  say:['"Darling, that street is beneath me."','"I don\'t bid. I win."','"Call me when you can afford the ocean."']},
 {id:'rick',tier:5,n:'Big Rick Calloway',e:'🦈',col:'#33454F',st:'Ruthless tycoon',d:'Owns half the billboards in town. Hates losing more than anything.',nbs:null,w0:2600000,cap:26000000,g:.012,agg:.95,
  say:['"Don\'t waste my time, kid."','"This town has room for one tycoon."','"Enjoy it while it lasts."']}];
RALL.push(
 {id:'brenda',tier:1,n:'Brenda "Bulldozer" Hayes',e:'🚜',col:'#B8860B',st:'Demolition queen',d:'Knocks down anything old and builds boxes. Fast and loud.',nbs:['rust','maple','old'],w0:95000,cap:640000,g:.024,agg:.5,
  say:['"Old houses? I flatten those."','"You fix, I bulldoze. I\'m faster."','"Nice porch. Shame if something happened to it."']},
 {id:'ingrid',tier:2,n:'Ingrid Holm',e:'🌿',col:'#1F8A8A',st:'Eco renovator',d:'Solar roofs, heat pumps and smug smiles. Buyers love her.',nbs:['maple','old','lake'],w0:240000,cap:2100000,g:.017,agg:.5,
  say:['"Is that a gas boiler? How quaint."','"Green homes sell faster, sweetie."','"I\'ll save the planet and steal your buyers."']},
 {id:'marcus',tier:3,n:'Marcus "The Closer" Bell',e:'🎩',col:'#8D5A2B',st:'Auction king',d:'Never misses an auction. Never blinks.',nbs:null,w0:430000,cap:4700000,g:.016,agg:.75,auc:1.12,
  say:['"See you at the auction."','"I can smell fear in a bidding room."','"Going once, going twice... mine."']},
 {id:'cast',tier:4,n:'The Castellano Family',e:'🍷',col:'#7A1F2B',st:'Old money',d:'Three generations of property. They think the town is theirs.',nbs:['old','hill','ocean'],w0:1150000,cap:10500000,g:.014,agg:.7,
  say:['"Our grandfather owned this street."','"New money is so... loud."','"We were here first. We\'ll be here last."']},
 {id:'kenji',tier:5,n:'Kenji Mori',e:'🚀',col:'#3949AB',st:'Tech billionaire',d:'Sold an app, now buys skylines. Plays to win.',nbs:['lake','hill','ocean'],w0:2700000,cap:25000000,g:.012,agg:.95,
  say:['"I optimise. You guess."','"My algorithm says you\'ll fold."','"Cute spreadsheet. I have a data centre."']});
let RIVALS=RALL.slice(0,5);
const gRV=id=>RALL.find(r=>r.id===id),rvState=id=>S.rv.find(r=>r.id===id);
const rvFits=(r,nb)=>!r.nbs||r.nbs.includes(nb);
function rivalsInit(){return [1,2,3,4,5].map(t=>pick(RALL.filter(r=>r.tier===t))).map(r=>({id:r.id,w:r.w0,buys:0,pins:[]}))}
function rvPin(x,nb,b){x.pins.unshift({nb,s:ri(1,9999),b:b||0});x.pins=x.pins.slice(0,7)}
function rivalsTick(){if(RIVALS.length!==S.rv.length||RIVALS.some((r,i)=>!r||r.id!==S.rv[i].id))syncWorld();S.market.forEach(h=>{if(h.rv&&!rvState(h.rv))delete h.rv});
 S.rv.forEach(x=>{if(S.acq.some(a=>a.id===x.id))return;const r=gRV(x.id);x.w=Math.max(r.w0*.5,x.w+x.w*r.g*(1-x.w/r.cap)*(.4+R()*1.2));
  if(x.w>1.5e6&&R()<.02){const nb=pick(NB.filter(n=>rvFits(r,n.id)&&n.lv<=S.lv+2)||NB);if(nb){rvPin(x,nb.id,1);news(r.e+' '+r.n+' broke ground on a new building in '+nb.n+'.')}}});
 if(S.wk<4)return;
 S.market.forEach(h=>{if(h.auc||h.tip)return;
  if(h.rv){if(S.wk>h.rvWk&&R()<.5){const x=rvState(h.rv),r=gRV(h.rv);h.gone=1;x.buys++;rvPin(x,h.nb);news(r.e+' '+r.n+' bought '+h.addr+' for '+money(h.rvAmt)+'.');if(h.seen)queue({k:'lost',rv:r.id,addr:h.addr,amt:h.rvAmt,nb:h.nb})}}
  else if(R()<rvInterest(h)){const c=RVA().filter(r=>rvFits(r,h.nb));if(c.length){const r=pickRival(c,h);h.rv=r.id;h.rvWk=S.wk;h.rvAmt=r500(Math.min(h.ask,sellerFloor(h)+h.ask*(.015+R()*.04)))}}});
 S.market=S.market.filter(h=>!h.gone)}
function richList(){return S.rv.filter(x=>!S.acq.some(a=>a.id===x.id)).map(x=>{const r=gRV(x.id);return {id:x.id,n:r.n,e:r.e,col:r.col,st:r.st,w:x.w}}).concat([{id:'me',n:'You',e:'⭐',col:'#2E7D4F',st:LV[S.lv].n,w:netWorth()}]).sort((a,b)=>b.w-a.w)}
function passCheck(){const me=netWorth();S.rv.forEach(x=>{if(!S.acq.some(a=>a.id===x.id)&&me>x.w&&!S.passed.includes(x.id)){S.passed.push(x.id);heatAdd(x.id,6);queue({k:'pass',rv:x.id});news('⭐ You passed '+gRV(x.id).n+' on the Rich List.')}})}
function rvTaunt(){if(R()<.35){const r=pick(RVA().filter(r=>!S.passed.includes(r.id)));if(r)news(r.e+' '+r.n+': '+pick(r.say))}}

/* ================= v2: house stories ================= */
const STORIES=[
 {k:'haunt',ic:'👻',t:'Locals swear it is haunted. Buyers are nervous until it is fixed up.'},
 {k:'hoard',ic:'📦',t:'The late owner never threw anything away. Who knows what is in there?'},
 {k:'star',ic:'🎸',t:'A 1970s rock drummer lived here. Restore it and fans will pay extra.'},
 {k:'mask',ic:'🎭',t:'Fresh paint outside. Inside is another story.'},
 {k:'feud',ic:'⚖️',t:'Three siblings inherited it. They just want out, fast.'},
 {k:'capsule',ic:'📻',t:'Untouched since 1962. Original everything, good and bad.'},
 {k:'rumour',ic:'🚉',t:'Word is a new train station is coming nearby. Could be nothing.'},
 {k:'bones',ic:'🦴',t:'Ugly as sin, but the bones are rock solid.'}];
const gSTO=k=>STORIES.find(s=>s.k===k);
function addStory(h){if(R()>.38)return;const st=pick(STORIES);h.story=st.k;
 if(st.k==='haunt')h.vb=-.1;
 if(st.k==='mask'){h.c.paint=ri(80,92);h.c.garden=ri(74,90);const pool=ISSUES.filter(x=>!h.iss.some(i=>i.k===x.k)).sort(()=>R()-.5);while(h.iss.length<2&&pool.length){const x=pool.pop();h.iss.push({k:x.k,n:x.n,c:x.c,cost:x.cost,wk:x.wk,hit:x.hit,known:0,fixed:0})}}
 if(st.k==='feud')h.mot=.9+R()*.1;
 if(st.k==='capsule')['kitchen','bath','elec','plumb'].forEach(k=>h.c[k]=ri(8,25));
 if(st.k==='rumour')h.rum=R()<.55?1:-1;
 if(st.k==='bones'){h.c.found=ri(86,96);h.c.roof=Math.max(h.c.roof,ri(62,80));h.iss=h.iss.filter(i=>i.c!=='found'&&i.c!=='roof')}}
function storyDone(h){if(h.story==='haunt'&&h.vb<0){h.vb=.04;news('👻 Your "haunted" house at '+h.addr+' is now the most famous house in town.')}
 if(h.story==='star'&&!h.starB){h.starB=1;h.vb=(h.vb||0)+.07;news('🎸 Rock fans are lining up to see the restored drummer\'s house.')}}
function rumourTick(h){if(!h.rum||S.wk-h.bought<3||R()>.09)return;const n=gNB(h.nb);
 if(h.rum>0){h.vb=(h.vb||0)+.12;paper('Train station confirmed','The city will build a new station a short walk from '+h.addr+'.','Your house there is now worth 12% more.','🚉')}else news('🚉 The train station near '+h.addr+' will be built somewhere else. Oh well.');h.rum=0}

/* ================= v2: lucky finds ================= */
const FINDS=[
 {k:'oak',ic:'🪵',t:'Original oak floors hiding under the old carpet!',fx:h=>{h.c.floors=100;h.q.floors=Math.max(h.q.floors,1);return 'The floors are now perfect, for free.'}},
 {k:'coins',ic:'🪙',t:'A jar of old silver coins inside a wall.',cash:[.008,.018]},
 {k:'art',ic:'🖼️',t:'A forgotten painting in the attic. An art dealer wants it.',cash:[.015,.045]},
 {k:'wine',ic:'🍷',t:'A sealed wine cellar behind a false wall.',cash:[.01,.025]},
 {k:'room',ic:'🚪',t:'A secret room behind the bookcase!',fx:h=>{h.sq=Math.round(h.sq*1.07/10)*10;return 'More space to sell. The house is now '+area(h.sq)+'.'}},
 {k:'fire',ic:'🔥',t:'A beautiful 1900s fireplace behind the drywall.',fx:h=>{h.vb=(h.vb||0)+.03;return 'Buyers will pay about 3% more.'}},
 {k:'car',ic:'🚗',t:'A classic car under a dusty tarp in the garage.',cash:[.02,.05],gar:1},
 {k:'letters',ic:'💌',t:'Wartime love letters. A museum pays to show them.',cash:[.004,.01]}];
function findRoll(h){let p=.17;if(h.story==='hoard')p=.75;else if(h.story==='capsule')p=.55;if(R()>p)return;
 const pool=FINDS.filter(f=>!f.gar||gST(h.sty).gar),f=pick(pool),base=gNB(h.nb).ppsf*h.sq*S.mkt[h.nb];let cash=0,msg='';
 if(f.cash){cash=r500(base*(f.cash[0]+R()*(f.cash[1]-f.cash[0])));S.cash+=cash;h.found=(h.found||0)+cash;msg='You sold it for '+money(cash,false)+'.'}else msg=f.fx(h);
 S.stat.finds++;cprog('find');news(f.ic+' Lucky find at '+h.addr+': '+f.t.toLowerCase());queue({k:'find',ic:f.ic,t:f.t,msg,cash,addr:h.addr})}

/* ================= v2: events & headlines ================= */
const CELEB=['A famous TV chef','A pop star','A pro quarterback','A Hollywood director','A tennis champion','A best-selling novelist','A famous podcaster'];
function paper(h,sub,eff,ic){news(ic+' '+h+'. '+eff);queue({k:'paper',h,sub,eff,ic})}
const bump=(id,m)=>S.mkt[id]=clamp(S.mkt[id]*m,.7,1.6);
function event(){if(S.wk<3||R()>.12*evBoost())return;const n=pick(unlockedNB()),sale=S.owned.filter(h=>h.state==='sale'),act=S.owned.some(h=>h.state==='reno')||S.dev.some(d=>d.state==='build');
 const E=[
  [3,()=>{bump(n.id,1.06);news('📈 A tech campus opens near '+n.n+'. Prices there jump 6%.')}],
  [2.4,()=>{bump(n.id,.95);news('📉 A highway plan worries '+n.n+' buyers. Prices dip 5%.')}],
  [1.1,()=>{bump(n.id,1.09);paper('New metro line for '+n.n,'Commuters cheer as the city approves three new stations.','Prices in '+n.n+' jump 9%.','🚇')}],
  [S.wk>30?.6:0,()=>{NB.forEach(x=>bump(x.id,.92));paper('Housing market wobbles','Nervous buyers wait after a weak jobs report.','Prices fall 8% everywhere. Bargain time.','📉')}],
  [.7,()=>{NB.forEach(x=>bump(x.id,1.05));paper('Property boom!','Big bonuses and few listings send buyers into a frenzy.','Prices rise 5% everywhere.','🚀')}],
  [1.4,()=>{S.market.push(genHouse(n.id,{wreck:1}));news('🏚️ A storm-damaged house just hit the market in '+n.n+'. Bargain hunters, go!')}],
  [S.owned.some(h=>h.state!=='rent')?.8:0,()=>{const h=pick(S.owned.filter(h=>h.state!=='rent'));h.c.garden=Math.max(5,h.c.garden-20);news('⛈️ A storm wrecked the garden at '+h.addr+'.')}],
  [1.3,()=>{const d=R()<(S.rate>.065?.65:.35)?-.0025:.0025;S.rate=clamp(S.rate+d,.035,.1);news((d<0?'🏦 The central bank cuts rates':'🏦 The central bank raises rates')+'. Mortgages now '+(S.rate*100).toFixed(2)+'%.')}],
  [sale.length?1.2:0,()=>{const h=pick(sale),who=pick(CELEB),amt=r500(h.price*1.12);h.offers.push({id:nid(),who:who+' ⭐',amt,wk:S.wk});paper(who+' wants your house','The star fell in love with '+h.addr+' at first sight.','An offer of '+money(amt)+' is waiting for you.','⭐')}],
  [sale.length?1:0,()=>{const h=pick(sale);for(let i=0;i<2;i++)h.offers.push({id:nid(),who:pick(FIRST)+' '+pick(LAST),amt:r500(h.price*(.97+R()*.06)),wk:S.wk});news('📱 Your listing at '+h.addr+' went viral. Two new offers!')}],
  [act?.8:0,()=>{S.owned.forEach(h=>{if(h.state==='reno'){h.left+=3;h.total+=3}});S.dev.forEach(d=>{if(d.state==='build')d.wk+=4});paper('Builders walk out','A city-wide strike stops work on building sites for a month.','Renovations take 3 more weeks, building sites 4 more.','🦺')}],
  [.6,()=>{S.cm={m:1.15,until:S.wk+6};paper('Lumber prices soar','A mill fire sends timber and steel prices up.','New renovations and builds cost 15% more for 6 weeks.','🪵')}],
  [S.owned.length?.7:0,()=>{const h=pick(S.owned),c=r500(trueValue(h)*.006+1500);S.cash+=c;news('🎬 A film crew paid '+money(c)+' to shoot a scene at '+h.addr+'.')}],
  [S.wk>20?.5:0,()=>{const x=pick(S.rv.filter(x=>x.w>gRV(x.id).w0*1.2&&!S.acq.some(a=>a.id===x.id)));if(!x)return;const r=gRV(x.id);x.w*=.7;const nbs=unlockedNB().filter(n=>rvFits(r,n.id));for(let i=0;i<2;i++){const h=genHouse((pick(nbs)||n).id);h.ask=r500(value(h,1)*.74);h.mot=1;h.fire=r.id;S.market.push(h)}
    paper(r.n+' in trouble','The '+r.st.toLowerCase()+' borrowed too much and must sell fast.','Two fire-sale houses are in the Market now.',r.e)}],
  [.8,rvTaunt]];
 let t=E.reduce((a,e)=>a+e[0],0)*R();for(const e of E){t-=e[0];if(t<=0){e[1]();return}}}

/* ================= v2: contracts ================= */
const CT=[
 {k:'buy',lv:0,t:c=>'Buy a house in '+gNB(c.p).n,p:()=>pick(unlockedNB()).id},
 {k:'sell',lv:0,t:c=>'Sell a house for at least '+money(c.p)+' profit',p:()=>r500(8000*Math.pow(2.1,S.lv))},
 {k:'insp',lv:0,t:()=>'Inspect a house before you buy it'},
 {k:'reno',lv:0,t:c=>'Finish '+c.n+' renovations',n:()=>2},
 {k:'auc',lv:0,t:()=>'Win an auction'},
 {k:'rent',lv:0,t:()=>'Rent out a house'},
 {k:'steal',lv:1,t:()=>'Buy a house a rival wants (look for 👀)'},
 {k:'rentinc',lv:1,t:c=>'Collect '+money(c.n)+' in rent',n:()=>r500(2500*Math.pow(2.1,S.lv))},
 {k:'streak',lv:1,t:c=>'Sell '+c.n+' houses in a row without a loss',n:()=>3},
 {k:'find',lv:1,t:()=>'Make a lucky find during a renovation'},
 {k:'lux',lv:2,t:()=>'Finish a luxury upgrade'},
 {k:'build',lv:2,t:()=>'Start a construction project'}];
const ctText=c=>CT.find(x=>x.k===c.k).t(c);
function newContract(){const have=S.con.map(c=>c.k),pool=CT.filter(c=>c.lv<=S.lv&&!have.includes(c.k)),t=pick(pool);
 return {id:nid(),k:t.k,p:t.p?t.p():0,n:t.n?t.n():1,c:0,rew:r500(2500*Math.pow(2.1,S.lv)*(t.k==='reno'||t.k==='streak'?1.5:1)),done:0}}
function conTick(){S.con=S.con.filter(c=>!c.done);while(S.con.length<3)S.con.push(newContract())}
function cprog(k,v){S.con.forEach(c=>{if(c.done||c.k!==k)return;
 if(k==='buy'&&v!==c.p)return;if(k==='sell'){if(v<c.p)return;c.c=1}else if(k==='rentinc')c.c+=v;else if(k==='streak')c.c=v;else c.c++;
 if(c.c>=c.n){c.done=1;S.cash+=c.rew;S.rep+=2;S.stat.con++;queue({k:'goal',rew:c.rew,t:ctText(c)});sfx('fanfare')}})}
function checkGoal(k){cprog(k)}

/* ================= v2: off-market tip of the day ================= */
function dailyTip(){const d=new Date(),k=d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();if(S.day===k)return;const first=!S.day;S.day=k;if(first){save();return}
 const n=pick(unlockedNB()),h=genHouse(n.id,{wreck:R()<.4});h.tip=1;h.ask=r500(value(h,1)*.8);h.mot=1;S.market.push(h);queue({k:'tip',id:h.id});save()}

/* ================= v2: staff ================= */
const STAFF=[
 {k:'agent',n:'Estate agent',ic:'🤝',nm:'Carla Mendes',d:['Agent fee drops to 4%','Fee 3.5% and more offers','Fee 3% and many more offers']},
 {k:'insp',n:'Inspector',ic:'🔍',nm:'Walt Brennan',d:['Inspections cost half','Free inspections','Free inspections, and he guesses the seller\'s lowest price']},
 {k:'fore',n:'Site foreman',ic:'🦺',nm:'Lou Russo',d:['Work and builds cost 5% less','10% less','15% less']},
 {k:'arch',n:'Architect',ic:'📐',nm:'Imani Hart',d:['Finished work is worth 2% more','4% more','7% more']},
 {k:'mgr',n:'Property manager',ic:'🗝️',nm:'Pete Okonkwo',d:['Rent 8% higher, collects 39 weeks of rent while you\'re away','Rent 16% higher, repairs half price, collects 52 weeks while away','Rent 25% higher, repairs half price, collects 78 weeks while away']},
 {k:'acct',n:'Accountant',ic:'🧮',nm:'Ruth Feldman',d:['Loan interest 0.5% lower','1% lower','1.5% lower, holding costs 30% lower']}];
const SAL=[0,250,800,2500],SLV=[1,2,4];
const st=k=>(S.staff&&S.staff[k])||0;
function hire(k){const l=st(k);if(l>=3)return;if(S.lv<SLV[l])return toast('Reach '+LV[SLV[l]].n+' first.');const fee=SAL[l+1]*4;if(S.cash<fee)return toast('You need '+money(fee,false)+' to sign them.');
 S.cash-=fee;S.staff[k]=l+1;const x=STAFF.find(s=>s.k===k);news(x.ic+' '+x.nm+(l?' was promoted to level '+(l+1):' joined as your '+x.n.toLowerCase())+'.');sfx('fanfare');save()}
function letGo(k){S.staff[k]=0;save()}
const salaries=()=>STAFF.reduce((a,x)=>a+SAL[st(x.k)],0);
const feeRate=()=>.05-[0,.01,.015,.02][st('agent')];
const costMul=()=>(1-.05*st('fore'))*(S.cm&&S.wk<S.cm.until?S.cm.m:1);
const archB=()=>[0,.02,.04,.07][st('arch')];
const rentMul=()=>1+[0,.08,.16,.25][st('mgr')];
const eRate=()=>Math.max(.01,S.rate-[0,.005,.01,.015][st('acct')]);
const holdMul=()=>st('acct')>=3?.7:1;
const inspCost=h=>st('insp')>=2?0:r500((250+h.sq*.25*gNB(h.nb).lab)*(st('insp')?.5:1));

/* ================= v2: district influence ================= */
const INFL=[[0,'Newcomer',0],[5,'Known name',.01],[12,'Top flipper',.03],[25,'Owns the street',.05]];
function infl(nb){const v=S.inf[nb]||0;let r=INFL[0];INFL.forEach(x=>{if(v>=x[0])r=x});return r}
const inflLv=nb=>INFL.indexOf(infl(nb));
function addInf(nb,v){const b=infl(nb);S.inf[nb]=(S.inf[nb]||0)+v;const a=infl(nb);if(a!==b){news('🏅 You are now a "'+a[1]+'" in '+gNB(nb).n+'. Buyers there pay '+Math.round(a[2]*100)+'% more.');queue({k:'infl',nb,t:a[1],b:a[2]})}}

/* ================= v2: save backup ================= */
function exportSave(){try{return btoa(unescape(encodeURIComponent(JSON.stringify(S))))}catch(e){return ''}}
function importSave(code){try{const s=JSON.parse(decodeURIComponent(escape(atob(code.trim()))));if(!s||!s.wk||!s.owned)throw 0;S=mig(s);syncWorld();save();return 1}catch(e){return 0}}

/* ================= v2: migrate old saves ================= */
function mig(s){s.v=2;s.rv=s.rv||rivalsInit();s.dev=s.dev||[];s.plots=s.plots||[];s.staff=s.staff||{};s.con=s.con||[];s.inf=s.inf||{};s.passed=s.passed||[];s.acq=s.acq||[];s.trend=s.trend||{};s.amb=s.amb||{};s.streak=s.streak||0;
 s.stat=Object.assign({bought:0,sold:0,rented:0,inspect:0,auctions:0,finds:0,builds:0,built:0,con:0,steal:0,beat:0,renos:0},s.stat||{});delete s.goal;return aiInit(s)}
