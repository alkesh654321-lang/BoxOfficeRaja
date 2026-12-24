/* =====================================================================
   v2.2 LIVING CITY: game AI
   - unique city + rival pool per player
   - player profile (learns your play style)
   - game director (boredom / struggle / dominance)
   - rival memory: heat, nemesis, wars, personal taunts
   - seller personalities with memory, promises
   - neighbourhood gentrification & saturation
   - story engine with recurring characters
   - your right-hand (assistant the player names)
   ===================================================================== */
const NB0=Object.fromEntries(NB.map(n=>[n.id,{ppsf:n.ppsf,dem:n.dem}]));
const CITY_A=['Bramble','Silver','Harbor','Oak','Cedar','North','Fair','Stone','Bright','Ash','Willow','Crown','Juniper','Copper','Kings','Hollow','Elder','Sterling'];
const CITY_B=['wood Bay','ridge','ford','field','mont','water','gate','port','vale','brook','haven','ton Falls','stead','wick'];
function genCity(flat){const mod={};NB.forEach(n=>mod[n.id]=flat?[1,1]:[+(0.9+R()*.2).toFixed(3),+(0.9+R()*.2).toFixed(3)]);return {n:pick(CITY_A)+pick(CITY_B),mod}}
function syncWorld(){if(!S.city)S.city=genCity(1);RIVALS=S.rv.map(x=>gRV(x.id)).filter(Boolean);NB.forEach(n=>{const b=NB0[n.id],m=S.city.mod[n.id]||[1,1];n.ppsf=Math.round(b.ppsf*m[0]);n.dem=b.dem*m[1]})}
const CAST_J=['Rosa Diaz','Nadia Brooks','Claire Okoye','Megan Shaw','Ruth Alvarez'],CAST_H=['Danny Kowalski','Benny Ortiz','Mick O\'Hara','Joe Santoro','Rusty Pell'],CAST_K=['Theo Grant','Leo Park','Sam Whitaker','Ollie Bennett','Jay Moreno'];
const genCast=()=>({jour:pick(CAST_J),handy:pick(CAST_H),kid:pick(CAST_K)});
function aiInit(s){s.city=s.city||genCity(s.v===1||!!s.owned.length);s.prof=s.prof||{nb:{},offN:0,offR:0,lux:0,parts:0};s.dir=s.dir||{ex:60,peak:0,cd:0};s.heat=s.heat||{};s.arcs=s.arcs||{};s.cast=s.cast||genCast();s.gent=s.gent||{};return s}

/* ---------- player profile ---------- */
const PSTY={bar:{n:'Bargain hunter',ic:'🔎',d:'You haggle hard and never overpay. Sellers are starting to recognise you.'},lux:{n:'Luxury flipper',ic:'💎',d:'Marble, glass and big margins. You chase the top of the market.'},
 land:{n:'Landlord',ic:'🗝️',d:'You keep what you buy. Slow, steady and always paid.'},dev:{n:'Developer',ic:'🏗️',d:'Why fix a house when you can build a skyline?'},gam:{n:'Risk taker',ic:'🎲',d:'Auctions, loans and bold bets. Fortune favours you, mostly.'},all:{n:'All-rounder',ic:'⚖️',d:'A bit of everything. The city can\'t work you out yet.'}};
function pstyleK(){const p=S.prof,sold=S.stat.sold,rent=S.stat.rented;if(S.stat.builds>=2)return 'dev';if(rent>=2&&rent>=sold*.6)return 'land';if(p.parts>=6&&p.lux/p.parts>.28)return 'lux';if(S.stat.auctions>=3||S.debt>netWorth()*.6)return 'gam';if(p.offN>=3&&p.offR/p.offN<.88)return 'bar';return 'all'}
function favNB(){let b=null,v=1;Object.entries(S.prof.nb).forEach(([k,n])=>{if(n>v&&unlockedNB().some(x=>x.id===k)){v=n;b=k}});return b}

/* ---------- excitement: every big moment feeds the director ---------- */
const EXV={sold:14,paper:9,deal:12,find:12,pass:20,level:25,story:12,lost:8,goal:8,built:20,reveal:8,amb:25,infl:8,crew:5,tip:6};
const _queue=queue;queue=function(x){_queue(x);if(S&&S.dir)S.dir.ex=clamp(S.dir.ex+(EXV[x.k]||3),0,100)};
const evBoost=()=>S.dir&&S.dir.ex<25?1.7:1;

/* ---------- rival memory: heat & nemesis ---------- */
function nemesis(){let best=null,b=4.9;RVA().forEach(r=>{const h=S.heat[r.id]||0;if(h>b){b=h;best=r.id}});return best}
function heatAdd(id,v){if(!id||!S.heat)return;S.heat[id]=(S.heat[id]||0)+v;const n=nemesis();if(n&&n!==S.nem){S.nem=n;const r=gRV(n);
 tell('nem',0,{av:r.e,col:r.col,who:r.n,role:'Rival · '+r.st,t:`You've crossed ${r.n.split(' ')[0]==='The'?'the '+r.n.split(' ').slice(1).join(' '):r.n.split(' ')[0]} one time too many. ${pick(['"This is personal now."','"I never forget a face. Or a lost deal."','"Watch your back, rookie."'])} From now on they will hunt where you hunt.`,ops:[['Bring it on','ok']],force:1})}}
const heatLv=id=>{const h=(S.heat||{})[id]||0;return h>=12?'Sworn enemy':h>=5?'Nemesis':h>=2?'Annoyed':'Barely noticed you'};
function rvInterest(h){if(S.war&&S.wk<S.war.until&&h.nb===S.war.nb)return .3;if(S.nem&&(h.seen||h.nb===favNB())&&RVA().some(r=>r.id===S.nem&&rvFits(r,h.nb)))return .14;return S.hard?.1:.07}
function pickRival(c,h){if(S.war&&S.wk<S.war.until&&h&&h.nb===S.war.nb){const w=c.find(r=>r.id===S.war.id);if(w)return w}const n=c.find(r=>r.id===S.nem);if(n&&R()<(h&&(h.seen||h.nb===favNB())?.65:.35))return n;return pick(c)}
function nemTaunt(sheet){const r=gRV(S.nem);if(!r)return;const L=richList(),me=L.findIndex(x=>x.id==='me'),them=L.findIndex(x=>x.id===r.id),last=S.log[0],fav=favNB(),T=[];
 if(last&&S.wk-last.wk<=3)T.push(last.profit>0?`"Saw you sold ${last.addr} for ${money(last.sold)}. I'd have got more."`:`"Lost money on ${last.addr}? Ouch. Want lessons?"`);
 if(fav)T.push(pickNR('turf',[`"${gNB(fav).n}? That's my turf now."`,`"Saw you sniffing around ${gNB(fav).n} again. Cute."`,`"I own more of ${gNB(fav).n} every week. Have you noticed?"`,`"Nice little patch, ${gNB(fav).n}. Shame if someone outbid you there."`]));
 if(them>=0)T.push(me>them?`"#${me+1} on the Rich List? Enjoy the view from down there."`:`"You're only ahead because I let you. For now."`);
 if(S.owned.some(h=>h.state==='sale'))T.push(`"Nobody wants your listings. I checked."`);
 T.push(pickNR('say'+r.id,r.say));const t=pickNR('nt'+S.nem,T);
 if(sheet)tell('msg',0,{av:r.e,col:r.col,who:r.n,role:'New message',t,ops:[['Ignore','ok']],msg:1});else news(r.e+' '+r.n+': '+t)}

/* ---------- seller personalities ---------- */
const PERS={desperate:{ic:'😰',n:'Desperate',l:['"Please, I just need this done."','"Can you go a little higher? I really need this."']},stubborn:{ic:'🪨',n:'Stubborn',l:['"I know what this house is worth."','"Not a cent lower."']},
 greedy:{ic:'🤑',n:'Greedy',l:['"Other buyers are calling, you know."','"Make it worth my while."']},sentimental:{ic:'🥹',n:'Sentimental',l:['"My kids grew up here."','"I just want it to go to someone who\'ll love it."']},easy:{ic:'🙂',n:'Easy-going',l:['"Let\'s meet in the middle."','"Sounds about right to me."']}};
const _addStory2=addStory;addStory=function(h){_addStory2(h);const r=R();h.pers=r<.17?'desperate':r<.34?'stubborn':r<.5?'greedy':r<.64?'sentimental':'easy';if(h.pers==='desperate')h.mot=Math.max(h.mot,.85);if(h.pers==='greedy')h.mot=Math.min(h.mot,.3)};
const sellerLine=h=>h.pers&&PERS[h.pers]?PERS[h.pers].l[(h.tries||0)%2]:'';
const _offer=offer;offer=function(h,amt,useLoan){S.prof.offN++;S.prof.offR+=amt/h.ask;if(amt<h.ask*.8&&h.pers!=='desperate'&&!h.offended){h.offended=1}return _offer(h,amt,useLoan)};

/* ---------- profile & story hooks ---------- */
const _buy=buy;buy=function(h,price,useLoan){const had=S.owned.length;_buy(h,price,useLoan);if(S.owned.length===had)return;S.prof.nb[h.nb]=(S.prof.nb[h.nb]||0)+1;if(h.rv)heatAdd(h.rv,3);
 if(h.prom){h.promUntil=S.wk+20;news('🤝 You promised '+h.seller.split(' ')[0]+' to keep '+h.addr+' as a family home for 20 weeks.')}
 if(!S.arcs.w&&S.stat.bought===1)S.arcs.w={step:0,wk:S.wk,who:h.seller,addr:h.addr,nb:h.nb}};
const _finishTask=finishTask;finishTask=function(h,t){_finishTask(h,t);S.prof.parts++;if(t.l===2)S.prof.lux++};
const _sell=sell;sell=function(h,o){const broke=h.promUntil&&S.wk<h.promUntil,nb=h.nb,addr=h.addr;_sell(h,o);
 if(broke){S.inf[nb]=Math.max(0,(S.inf[nb]||0)-4);S.bad={nb,until:S.wk+8};tell('j',9,{av:'📰',col:'#5A5145',who:S.cast.jour,role:'Reporter, The Curb Chronicle',t:`Front page: "Flipper breaks promise to ${h.seller.split(' ')[0]}." ${S.cast.jour.split(' ')[0]} wrote about the house at ${addr}. Buyers in ${gNB(nb).n} will offer about 4% less for 8 weeks, and your name there took a hit.`,ops:[['Ouch','ok']],force:1});return}
 const pr=S.log[0]?S.log[0].profit:0;if(pr>=r500(40000*Math.pow(1.9,S.lv))&&(!S.arcs.j||S.wk-S.arcs.j.wk>30)){S.arcs.j={wk:S.wk,nb,addr};tell('j',1,{av:'📰',col:'#5A5145',who:S.cast.jour,role:'Reporter, The Curb Chronicle',t:`"I heard about your sale at ${addr}. Readers love a good before and after. Can I write a feature about you?"`,ops:[['Sure, come over','yes'],['No thanks','no']],nb})}};
const _rentOut=rentOut;rentOut=function(h){_rentOut(h);S.prof.nb[h.nb]=(S.prof.nb[h.nb]||0)+.5};
const _designDone=designDone;designDone=function(h){_designDone(h);const g=S.gent[h.nb]||0;if(g<.15){S.gent[h.nb]=g+.004;bump(h.nb,1.004);if(Math.floor((g+.004)/.04)>Math.floor(g/.04))paper('Your work is changing '+gNB(h.nb).n,'Renovated homes are lifting the whole street. Cafes are moving in.','Prices in '+gNB(h.nb).n+' are up '+Math.round((g+.004)*100)+'% thanks to you.','☕')}};
const _startReno2=startReno;startReno=function(h){_startReno2(h);if(h.state==='reno'&&S.danny&&h.left>1&&R()<.4){h.left--;h.total--;news('🧰 '+S.cast.handy.split(' ')[0]+' found a shortcut. '+h.addr+' will finish a week early.')}};
let satur=nb=>Math.max(0,S.owned.filter(h=>h.nb===nb&&h.state==='sale').length-1)*.08;
const offMod=nb=>(nb==='hill'&&S.sig&&S.sig.golf&&S.sig.golf.st==='done'?.05:0)+(S.bad&&S.bad.nb===nb&&S.wk<S.bad.until?-.04:0)+(S.rum&&S.wk<S.rum?-.05:0)+(typeof ecoOff==='function'?ecoOff(nb):0)+(typeof hqOff==='function'?hqOff():0);

/* ---------- story engine ---------- */
function tell(arc,step,o){if(!o.force&&S.storyWk>=S.wk)return 0;S.storyWk=S.wk;if(S.arcs[arc]&&typeof S.arcs[arc]==='object')S.arcs[arc].step=step;queue(Object.assign({k:'story',arc,step},o));return 1}
function storyTick(){const A=S.arcs,C=S.cast;if(S.storyWk>=S.wk-3)return;
 if(A.w&&A.w.step===0&&S.wk-A.w.wk>=14){tell('w',1,{av:'👵',col:'#B07AA1',who:A.w.who,role:'Sold you your first house',t:`"You did lovely work on my old house at ${A.w.addr}. My sister June is moving into a care home, and she would rather sell her place to you than to strangers. Will you go and see her?"`,ops:[['Visit June','go'],['Not now','no']]});return}
 if(A.w&&A.w.step===1&&S.wk-A.w.wk>=26){tell('w',2,{av:'👵',col:'#B07AA1',who:A.w.who,role:'An old friend',t:`"I've told everyone at the bridge club about you, dear." Word of mouth is spreading in ${gNB(A.w.nb).n}.`,ops:[['That\'s lovely','ok']]});addInf(A.w.nb,4);return}
 if(!A.h&&S.stat.renos>=3){A.h={step:0,wk:S.wk};tell('h',0,{av:'🧰',col:'#8C6A3F',who:C.handy,role:'Handyman looking for work',t:`"Saw your crews at work. I'm quick, I'm cheap, and I know every shortcut in the book. $150 a week and I'm yours."`,ops:[['Hire him','yes'],['No thanks','no']]});return}
 if(A.h&&A.h.step===1&&S.wk-A.h.wk>=30){tell('h',2,{av:'🧰',col:'#8C6A3F',who:C.handy,role:'Your handyman',t:`"Boss, ${gRV(pick(RVA())||RIVALS[0]).n} offered me double. Pay me $450 a week and I stay."`,ops:[['Pay him $450','yes'],['Let him go','no']]});return}
 const rn=S.owned.find(h=>h.state==='rent'&&S.wk-h.rented>=20);if(rn&&R()<.07&&(!A.t||S.wk-A.t.wk>25)){const amt=r500(trueValue(rn)*.98);A.t={wk:S.wk,id:rn.id,amt};const sn=pick(LAST);tell('t',0,{av:'🏡',col:'#2F7FB5',who:'The '+sn+' family',role:'Your tenants at '+rn.addr,t:pickNR('ten',TENANT)(money(amt)),ops:[['Sell it to them','yes'],['Keep renting','no']],id:rn.id,amt});return}
 if(S.lv>=2&&!A.p&&R()<.05){const amt=r500(Math.max(10000,netWorth()*.02));A.p={step:0,wk:S.wk,amt};tell('p',0,{av:'🧑‍🎓',col:'#E07A2E',who:C.kid,role:'Young investor',t:`"I've watched every deal you've made. I've found my first house, but I'm ${money(amt)} short. Back me and I'll pay you back double. Probably."`,ops:[['Back the kid','yes'],['Sorry, no','no']],amt});return}
 if(A.p&&A.p.step===1&&S.wk>=A.p.ret){if(A.p.ok){S.cash+=A.p.amt*2.2;tell('p',2,{av:'🧑‍🎓',col:'#E07A2E',who:C.kid,role:'Your protégé',t:`"We did it! The flip sold. Here's ${money(A.p.amt*2.2)}, as promised. Thank you for believing in me."`,ops:[['Proud of you','ok']]})}else tell('p',2,{av:'🧑‍🎓',col:'#E07A2E',who:C.kid,role:'Your protégé',t:`"I'm so sorry. The foundation was gone and I had to sell at a loss. I'll pay you back one day."`,ops:[['Lesson learned','ok']]});return}
 if(S.nem&&(S.heat[S.nem]||0)>=12&&(!A.n||S.wk-A.n.wk>40)&&R()<.15){const r=gRV(S.nem),c=r500(Math.max(5000,netWorth()*.008));A.n={wk:S.wk};S.rum=S.wk+6;tell('n',0,{av:r.e,col:r.col,who:r.n,role:'Your nemesis',t:`${r.n} is telling everyone your renovations are cheap and nasty. Buyers will offer about 5% less for 6 weeks. A PR firm could stop the rumours for ${money(c)}.`,ops:[['Hire a PR firm','pr'],['Ignore it','no']],c});return}
 if(S.nem&&R()<.1)nemTaunt(1)}
function storyAct(s,a){const A=S.arcs,k=s.arc+':'+a;
 if(k==='w:go'){const h=genHouse(A.w.nb);COMP.forEach(c=>h.c[c.k]=Math.max(h.c[c.k],ri(35,60)));h.iss=[];h.story=null;h.vb=0;h.seller='June '+A.w.who.split(' ').slice(-1)[0];h.why='Moving into a care home.';h.pers='sentimental';h.ask=r500(value(h,1)*.84);h.mot=1;h.tip=1;h.seen=1;S.market.unshift(h);return {k:'list',id:h.id}}
 if(k==='j:yes'){addInf(s.nb||A.j.nb,4);paper('The flipper changing '+gNB(s.nb||A.j.nb).n,S.cast.jour+' visits the investor everyone is talking about.','Your name grows across '+gNB(s.nb||A.j.nb).n+'.','📰')}
 if(k==='h:yes'&&s.step===0){S.danny={w:150};A.h.step=1;A.h.wk=S.wk;news('🧰 '+S.cast.handy+' joined your team.')}
 if(k==='h:no'&&s.step===0)A.h.step=9;
 if(k==='h:yes'&&s.step===2){S.danny={w:450};A.h.step=3}
 if(k==='h:no'&&s.step===2){S.danny=null;A.h.step=3;news('🧰 '+S.cast.handy.split(' ')[0]+' left to work for a rival.')}
 if(k==='t:yes'){const h=S.owned.find(x=>x.id===s.id);if(h){h.state='own';sell(h,{id:nid(),who:s.who,amt:s.amt,wk:S.wk,nofee:1})}}
 if(k==='p:yes'){if(S.cash<s.amt){toast('Not enough cash.');A.p.step=9;return}S.cash-=s.amt;A.p.step=1;A.p.ret=S.wk+ri(12,20);A.p.ok=R()<.7;news('🧑‍🎓 You backed '+S.cast.kid+'\'s first flip.')}
 if(k==='p:no')A.p.step=9;
 if(k==='n:pr'){if(S.cash<s.c){toast('Not enough cash.');return}S.cash-=s.c;S.rum=0;news('📣 Your PR firm shut down the rumours.')}
 return null}

/* ---------- game director ---------- */
const asN=()=>(S.asst&&S.asst.n)||'Ava',asL=()=>asN().charAt(0).toUpperCase();
const asID=()=>({av:asL(),col:'#1C2321',who:asN(),role:'Your right-hand'});
function dirTick(){const d=S.dir;d.ex=Math.max(0,d.ex-4);const w=netWorth();d.peak=Math.max(d.peak||0,w);if((d.cd||0)>S.wk||S.wk<6)return;
 const lastSale=S.log[0]?S.log[0].wk:0,L=richList(),struggling=(S.wk>10&&S.cash<8000&&S.wk-lastSale>12&&!S.owned.some(h=>h.state==='sale'&&(h.offers||[]).length))||(S.wk>20&&w<d.peak*.7),top=L[0].id==='me'&&L[1]&&w>L[1].w*1.4;
 if(struggling){d.cd=S.wk+10;rescue();return}
 if(top&&R()<.3){d.cd=S.wk+8;challenge();return}
 if(d.ex<22){d.cd=S.wk+5;spotlight()}}
function rescue(){const r=R();
 if(r<.45){const n=unlockedNB()[0],h=genHouse(n.id,{wreck:1});h.story=null;h.vb=0;h.iss=[];h.ask=r500(value(h,1)*.68);h.mot=1;h.tip=1;h.pers='desperate';S.market.unshift(h);tell('ava',0,Object.assign({t:`Things look tight, so I went looking. A desperate owner in ${n.n} will take about 32% under value for ${h.addr}. It's a wreck, but a cheap one. This could turn things around.`,ops:[['Show me','see'],['Later','ok']],id:h.id,force:1},asID()))}
 else if(r<.75&&S.debt>0){S.grace=S.wk+6;tell('ava',0,Object.assign({t:pickNR('grace',GRACE1),ops:[['Thanks, '+asN(),'ok']],force:1},asID()))}
 else{const h=S.owned.find(h=>h.state==='sale');if(h){const amt=r500(Math.max(h.price*.99,trueValue(h)));h.offers.push({id:nid(),who:pick(FIRST)+' '+pick(LAST),amt,wk:S.wk});tell('ava',0,Object.assign({t:`I found a serious buyer for ${h.addr}. They've offered ${money(amt)}. Take a look.`,ops:[['See the offer','mine'],['Later','ok']],id:h.id,force:1},asID()))}else{S.grace=S.wk+6;tell('ava',0,Object.assign({t:pickNR('grace2',GRACE2),ops:[['Thanks, '+asN(),'ok']],force:1},asID()))}}}
function spotlight(){const k=pstyleK(),ns=unlockedNB();let t='';
 if(k==='bar'){for(let i=0;i<3;i++)S.market.push(genHouse(pick(ns).id,{wreck:1}));t='A storm just hit. Three wrecked houses came onto the Market at once. You love a bargain. Go and look.'}
 else if(k==='lux'){const nb=ns[ns.length-1];S.vip={nb:nb.id,until:S.wk+12};t=`A famous actress is house-hunting in ${nb.n}. If you list a house there with 3 or more luxury upgrades in the next 12 weeks, she'll make a big offer.`}
 else if(k==='land'){S.rboom=S.wk+8;t='Rents are booming. Every rental you own pays 15% extra for the next 8 weeks.'}
 else if(k==='dev'&&S.lv>=2){const p=genPlot(pick(ns).id);p.lot=Math.round(p.lot*1.6/1000)*1000;p.ask=r500(p.lot*gNB(p.nb).ppsf*S.mkt[p.nb]*.11*.75);p.mega=1;S.plots.unshift(p);t=`The city is selling a huge plot at ${p.addr} cheaply to get it built on. Perfect for you.`}
 else if(k==='gam'){const h=genHouse(pick(ns).id,{auction:1,wreck:1});h.story='hoard';h.ask=r500(value(h,1)*.5);S.market.unshift(h);t='A mystery auction: a hoarder\'s house, sold as seen, starting at half its value. Could be treasure, could be a money pit.'}
 else{if(S.nem&&R()<.5){nemTaunt(1);return}dealsTick(1);return}
 tell('ava',0,Object.assign({t,ops:[['Let\'s go','ok']],force:1},asID()))}
function challenge(){const id=S.nem||(RVA().slice().sort((a,b)=>rvState(b.id).w-rvState(a.id).w)[0]||{}).id;if(!id)return;const r=gRV(id),nb=favNB()||unlockedNB()[0].id;S.war={id,nb,until:S.wk+6};heatAdd(id,2);
 tell('war',0,{av:r.e,col:r.col,who:r.n,role:'Rival · '+r.st,t:`${warLine(r,nb)} ${r.n} declares a bidding war in ${gNB(nb).n}. For 6 weeks they'll chase every house there. Buy fast or lose them.`,ops:[['Game on','ok']],force:1})}

/* ---------- weekly AI tick ---------- */
function aiTick(){Object.keys(S.heat).forEach(k=>S.heat[k]*=.985);
 if(S.grace&&S.wk<=S.grace)S.cash+=Math.round(S.debt*eRate()/52);
 if(S.rboom&&S.wk<=S.rboom)S.owned.forEach(h=>{if(h.state==='rent')S.cash+=Math.round(h.rent*.15)});
 if(S.vip&&S.wk<=S.vip.until){const h=S.owned.find(h=>h.state==='sale'&&h.nb===S.vip.nb&&COMP.filter(c=>h.q[c.k]===2).length>=3);if(h){h.offers.push({id:nid(),who:'A famous actress ⭐',amt:r500(h.price*1.15),wk:S.wk});S.vip=null;paper('Star buys in '+gNB(h.nb).n,'The actress fell for your luxury finishes at '+h.addr+'.','Her offer is 15% over your asking price.','🎬')}}
 if(S.danny)S.cash-=S.danny.w;
 promTick();dirTick();storyTick();if(S.nem&&R()<.08)nemTaunt(0)}

/* ---------- your right-hand (assistant) ---------- */
let AVA={key:'',tips:[]};
function evalDeal(h){const y={...h,c:{...h.c},q:{...h.q},iss:h.iss.map(i=>({...i}))};let cost=0;
 COMP.forEach(c=>{let best=null;[0,1,2].forEach(L=>{if(!planOK(h,c.k,L))return;const z={...y,c:{...y.c},q:{...y.q},iss:y.iss.map(i=>({...i}))};z.c[c.k]=L===0?Math.max(z.c[c.k],77):L===2?100:95;if(L)z.q[c.k]=Math.max(z.q[c.k],L);z.iss.forEach(s=>{if(s.c===c.k)s.fixed=1});const g=value(z)-value(y)-taskCost(h,c.k,L);if(g>0&&(!best||g>best.g))best={L,g}});
  if(best){cost+=taskCost(h,c.k,best.L);y.c[c.k]=best.L===0?Math.max(y.c[c.k],77):best.L===2?100:95;if(best.L)y.q[c.k]=Math.max(y.q[c.k],best.L);y.iss.forEach(s=>{if(s.c===c.k)s.fixed=1})}});
 const buy=r500(st('insp')>=3?sellerFloor(h)+h.ask*.01:h.ask*.92),v=value(y),p=v*(1-feeRate())-buy-closing(buy)-cost-v*.0015*4;return {h,buy,v,cost,p,cash:buy+closing(buy)+cost}}
function avaTips(){const key=[S.wk,S.lmkOn?S.lmkOn.k:'',S.market.length,Math.round(S.cash/2000),S.owned.map(h=>h.id+h.state+((h.offers||[]).length)).join(),S.dev.map(d=>d.state).join()].join('|');if(AVA.key===key)return AVA.tips;const T=[],add=(s,ic,t,a,v)=>T.push({s,ic,t,a,v});
 if(S.cash<0)add(99,'🚨',`You're ${money(-S.cash)} in the red. Sell or rent something soon.`,'tab','mine');
 S.owned.filter(h=>h.state==='sale'&&(h.offers||[]).length).slice(0,1).forEach(h=>{const o=h.offers.slice().sort((a,b)=>b.amt-a.amt)[0],p=o.amt-agentFee(o.amt)-h.paid-h.spent-(h.held||0);add(95,'💰',`${esc(h.addr)} has an offer of <b>${money(o.amt)}</b>. That's ${p>=0?'a profit of':'a loss of'} about ${money(Math.abs(p))}.`,'mine',h.id)});
 S.market.filter(h=>h.rv&&h.seen).slice(0,1).forEach(h=>add(90,'⚠️',`${esc(gRV(h.rv).n)} is about to buy ${esc(h.addr)}, the house you looked at. Decide now.`,'open',h.id));
 S.owned.filter(h=>h.reveal).slice(0,1).forEach(h=>add(88,'✨',`The renovation at ${esc(h.addr)} is done. Come and see the before and after.`,'reveal',h.id));
 S.dev.filter(d=>d.state==='done'&&d.t).slice(0,1).forEach(d=>add(87,'🏗️',`Your ${gBT(d.t).n.toLowerCase()} is finished. ${d.off?'An investor offers '+money(d.off.amt)+'.':'Set an asking price and investors will come.'}`,'dev',d.id));
 S.dev.filter(d=>d.state==='build'&&d.pause).slice(0,1).forEach(d=>add(92,'⏸️',`Work at ${esc(d.addr)} is paused for lack of cash.`,'dev',d.id));
 if(crewsBusy()<S.crews){const h=S.owned.find(h=>h.state==='own'&&!h.renoDone);if(h)add(85,'🔨',`${esc(h.addr)} is sitting idle and a crew is free. Plan the renovation.`,'plan',h.id)}
 S.owned.filter(h=>h.state==='own'&&h.renoDone&&!h.reveal).slice(0,1).forEach(h=>add(80,'🏷️',`${esc(h.addr)} is ready. Sell it or rent it out. Every week it sits costs you money.`,'mine',h.id));
 S.owned.filter(h=>h.state==='sale'&&S.wk-h.listed>=4&&!(h.offers||[]).length&&h.price>trueValue(h)*1.03).slice(0,1).forEach(h=>add(76,'📉',`No offers on ${esc(h.addr)} for ${S.wk-h.listed} weeks. I'd ask about ${money(r500(trueValue(h)))}.`,'sellp',h.id));
 if(S.owned.filter(h=>h.state==='own'||h.state==='reno').length<=S.crews){let best=null;S.market.filter(h=>!h.auc).forEach(h=>{const e=evalDeal(h);if(e.cash<=S.cash+maxLoan(e.buy)&&(!best||e.p>best.p))best=e});
  if(best&&best.p>0)add(70,'🏆',`Best deal I can see: <b>${esc(best.h.addr)}</b> in ${gNB(best.h.nb).n}. Offer about ${money(best.buy)}, renovate, and sell for about ${money(best.v)}. Profit around <b>${money(best.p)}</b>${best.h.insp?'':' if there are no hidden problems'}.${avaNote()}`,'open',best.h.id);
  else if(!best)add(40,'🔎','Nothing on the Market fits your budget right now. New houses arrive every week.','tab','market')}
 if(S.lmkOn){const L=gLM(S.lmkOn.k);add(S.cash+S.lmkOn.price*.5>S.lmkOn.price*1.02?72:35,L.ic,`A ${RAR[L.r].n.toLowerCase()} landmark is for sale: the ${L.n.toLowerCase()} for ${money(S.lmkOn.price)}. Only ${wkT(S.lmkOn.until-S.wk)} (⏱ ${rt(S.lmkOn.until-S.wk)}) before a rival grabs it.`,'lmk',L.k)}
 const c=S.con.find(c=>!c.done&&c.n>1&&c.c/c.n>=.5);if(c)add(55,'📋',`You're close on a contract: ${esc(ctText(c))}. Reward ${money(c.rew)}.`,'tab','market');
 if(S.lv>=2&&!S.dev.length&&S.plots.length&&S.cash>S.plots[0].ask*1.5)add(50,'🏗️','You have cash sitting idle. A building project could grow it faster than flips.','plot',S.plots[0].id);
 if(S.war&&S.wk<S.war.until)add(65,'⚔️',`${esc(gRV(S.war.id).n)} is chasing every house in ${gNB(S.war.nb).n} for ${S.war.until-S.wk} more weeks.`,'nb',S.war.nb);
 const fav=favNB();if(fav&&rvListings(fav)>=2)add(45,'🏘️',`Rivals have ${rvListings(fav)} renovated houses for sale in ${gNB(fav).n}. Buyers have choice there, so price yours sharply.`,'nb',fav);
 if(fav&&S.trend[fav])add(30,'🎨',`Buyers in ${gNB(fav).n}, your favourite area, want ${gDSG(S.trend[fav]).n.toLowerCase()} homes right now.`,'nb',fav);
 if(S.nem)add(20,'😈',`${esc(gRV(S.nem).n)} has made you their nemesis${fav?' and is hunting in '+gNB(fav).n:''}.`,'rival',S.nem);
 T.sort((a,b)=>b.s-a.s);AVA={key,tips:T.slice(0,3)};return AVA.tips}
function vAva(){const T=avaTips();return `<div class="card ava"><div class="row"><span class="aav">${esc(asL())}</span><div style="flex:1"><b>${esc(asN())}</b><small class="sub"> · your right-hand</small></div></div>${T.length?T.map(t=>`<button class="tip" data-a="${t.a}" data-v="${t.v}"><span class="ti">${t.ic}</span><span>${t.t}</span><i>›</i></button>`).join(''):'<p class="sub">All good here. Press play and I\'ll keep watching.</p>'}</div>`}
function vProfile(){const k=pstyleK(),p=PSTY[k],fav=favNB(),n=S.nem&&gRV(S.nem);
 return `<div class="card"><h3>🧠 How ${esc(S.city.n)} sees you</h3><div class="row"><div class="pav">${p.ic}</div><div style="flex:1"><b>${p.n}</b><p class="sub">${p.d}</p></div></div>
 <div class="kv"><span>Favourite area</span><b>${fav?gNB(fav).n:'Not yet'}</b></div><div class="kv"><span>Nemesis</span><b>${n?n.e+' '+esc(n.n):'None yet'}</b></div>
 <p class="sub">${esc(asN())}, your rivals and the market all learn from how you play. Your rivals copy what works for you.</p></div>`}

/* ---------- sheets & clicks ---------- */
/* v3.5: every message from a person looks like a phone chat */
function chatSplit(t){const out=[];let rest=String(t||'');const re=/"([^"]+)"/g;let m,last=0;
 while((m=re.exec(rest))){const pre=rest.slice(last,m.index).trim();if(pre)out.push({n:pre});out.push({q:m[1]});last=re.lastIndex}
 const tail=rest.slice(last).trim();if(tail)out.push(out.length?{n:tail}:{q:tail});return out}
function shStory(s){const M=s.msgs?s.msgs.map(x=>typeof x==='string'?{q:x}:x):chatSplit(s.t),col=s.col||'#1C2321',isAva=s.arc==='ava';let q=0;
 const log=M.map(x=>x.q!==undefined?`<div class="bin" style="--d:${(q++)*0.55}s">${esc(x.q)}</div>`:x.card?`<div class="ccard" style="--d:${(q++)*0.55}s">${x.card}</div>`:`<div class="sys" style="--d:${(q++)*0.55}s">${esc(x.n)}</div>`).join('');
 return `<div class="chat"><div class="ctop"><span class="cav" style="background:${col}">${s.av}</span><div style="flex:1;min-width:0"><b>${esc(s.who)}</b><small>${esc(s.role||'')}</small></div><span class="onl">${isAva?'on call':'online'}</span></div>
 <div class="clog"><div class="day">${typeof gDate==='function'?gDate(S.wk):'Week '+S.wk} · now</div>${log}<div class="seen" style="--d:${q*0.55}s">Delivered</div></div>
 <div class="creply" style="--d:${q*0.55+.15}s">${s.ops.map((o,i)=>`<button class="rbub ${i===0?'pri':''}" data-a="sto" data-v="${o[1]}">${esc(o[0])}</button>`).join('')}</div></div>`}
function v22click(a,v,s){
 if(a==='sto'){let nx=null;if(s.arc==='ava'){if(v==='see')nx={k:'list',id:s.id};if(v==='mine')nx={k:'mine',id:s.id}}else nx=storyAct(s,v);UI.sheet=null;renderSheet();render();if(nx){const h=S.market.find(x=>x.id===nx.id);if(h)h.seen=1;openSheet(nx)}else nextQueue();save();return 1}
 if(a==='promise'){const h=S.market.find(x=>x.id===s.id);if(h){h.prom=1;delete h.counter;toast('🤝 '+h.seller.split(' ')[0]+' smiles. The price just got softer.')}renderSheet();return 1}
 if(a==='evict'){const h=S.owned.find(x=>x.id==v);if(h&&h.state==='rent'&&S.wk-h.rented<26&&R()<.5){S.bad={nb:h.nb,until:S.wk+6};tell('j',8,{av:'📰',col:'#5A5145',who:S.cast.jour,role:'Reporter, The Curb Chronicle',t:`"Family evicted after just ${S.wk-h.rented} weeks." ${S.cast.jour.split(' ')[0]} wrote about your tenants at ${h.addr}. Buyers in ${gNB(h.nb).n} will offer a little less for a while.`,ops:[['Fair enough','ok']],force:1})}return 0}
 return 0}

/* ---------- name your right-hand ---------- */
const cleanName=v=>String(v||'').replace(/[<>&"'`]/g,'').trim().slice(0,14);
function vAsName(){return `<div class="card"><h3>🤝 Your right-hand</h3><p class="sub">The one who finds you deals and warns you about rivals. Give them a name.</p><input id="asn" class="tin" maxlength="14" value="${esc(asN())}" aria-label="Name of your right-hand" placeholder="Ava"></div>`}
document.addEventListener('input',e=>{if(e.target.id==='asn'&&S){S.asst=S.asst||{};S.asst.n=cleanName(e.target.value)||'Ava';save()}});
document.addEventListener('change',e=>{if(e.target.id==='asn'&&S){render()}});

/* ---------- promise tracking (v2.7.1) ---------- */
const promLeft=h=>h.promUntil?Math.max(0,h.promUntil-S.wk):0;
const promOn=h=>!!h.promUntil&&S.wk<h.promUntil;
function promTag(h){if(!h.promUntil)return '';return promOn(h)?`<span class="tag ylw">🤝 Promise: ${promLeft(h)} wk left</span>`:'<span class="tag grn">✅ Promise kept</span>'}
function vProm(h){if(!h.promUntil)return '';const who=esc((h.seller||'the seller').split(' ')[0]),done=20-promLeft(h);
 if(!promOn(h))return `<div class="note good">✅ <b>Promise kept.</b> You looked after ${who}'s home for 20 weeks. You're free to sell it whenever you like.</div>`;
 return `<div class="card prom"><div class="row"><b style="flex:1">🤝 Your promise to ${who}</b><small class="sub">week ${done} of 20</small></div><div class="bar"><i style="width:${done/20*100}%;background:var(--tape)"></i></div><p class="sub">Keep it as a family home (renting is fine). <b>${wkT(promLeft(h))} left</b> ${rtc(promLeft(h))}, until week ${h.promUntil}. Selling before then breaks the promise, and the newspaper will hear about it.</p></div>`}
function promTick(){S.owned.forEach(h=>{if(h.promUntil&&!h.promOk&&S.wk>=h.promUntil){h.promOk=1;S.stat.promKept=(S.stat.promKept||0)+1;addInf(h.nb,2);paper('Promise kept','You kept '+(h.seller||'the seller').split(' ')[0]+'\'s home as a family home for 20 weeks.','Your name in '+gNB(h.nb).n+' grows. You can sell '+h.addr+' any time now.','🤝')}})}
