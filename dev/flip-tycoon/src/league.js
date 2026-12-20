/* =====================================================================
   v2.9 LEAGUES: the Rich List never ends
   City → Region → Nation → World. Each league has five tycoons whose
   fortunes are set relative to yours when you arrive, and who keep
   growing and fight back when you pass them.
   ===================================================================== */
const LG=[{n:'City',ic:'🏙️',full:'your city'},{n:'Region',ic:'🗺️',full:'the Coastal Region'},{n:'Nation',ic:'🦅',full:'the Nation'},{n:'World',ic:'🌍',full:'the World'}];
const LGT={
 1:[{id:'gage',n:'Harlan Gage',e:'🤠',col:'#8C5A2B',st:'Ranch-land developer',d:'Turned his family ranches into suburbs. Thinks in square miles.'},
  {id:'zhao',n:'Mei Lin Zhao',e:'🏙️',col:'#3B6EA8',st:'Tower builder',d:'Builds glass towers in every port town. Never misses a deadline.'},
  {id:'bell',n:'The Bellweather Trust',e:'🏛️',col:'#6B5B95',st:'Old trust fund',d:'A hundred years of quiet money and very patient lawyers.'},
  {id:'rourke',n:'Dominic Rourke',e:'⚓',col:'#24577A',st:'Harbour baron',d:'Owns the docks, the marinas and half the waterfront.'},
  {id:'raman',n:'Priya Raman',e:'📊',col:'#C0563B',st:'Data-driven investor',d:'Buys whole streets because a spreadsheet told her to. It\'s usually right.'}],
 2:[{id:'ashby',n:'Conrad Ashby',e:'🦅',col:'#2F4858',st:'National homebuilder',d:'Builds ten thousand homes a year. His name is on every billboard.'},
  {id:'cruz',n:'Valentina Cruz',e:'🌹',col:'#B0304A',st:'Luxury hotelier',d:'Her hotels are booked a year ahead, in every big city.'},
  {id:'sterling',n:'Sterling & Vane',e:'🏦',col:'#455A64',st:'Investment bank',d:'They don\'t buy houses. They buy companies that buy houses.'},
  {id:'brandt',n:'Otto Brandt',e:'🏗️',col:'#D18B1F',st:'Construction giant',d:'Owns the cranes everyone else rents.'},
  {id:'okoye',n:'Amara Okoye',e:'💠',col:'#16806E',st:'Green city builder',d:'Builds whole eco-neighbourhoods. Governments call her first.'}],
 3:[{id:'eklund',n:'Lars Eklund',e:'❄️',col:'#3A7CA5',st:'Nordic fund manager',d:'Manages a fortune bigger than some countries. Very calm. Very cold.'},
  {id:'monti',n:'Aurelio Monti',e:'🛥️',col:'#9C2F2F',st:'Riviera dynasty',d:'Owns coastlines, not houses.'},
  {id:'varga',n:'The Varga Dynasty',e:'👑',col:'#7B5EA7',st:'Five-generation empire',d:'Their great-grandfather bought a city block. Now they buy cities.'},
  {id:'nova',n:'Nova Global Fund',e:'🌐',col:'#2E6F95',st:'Sovereign-style fund',d:'Trillions looking for a home. Literally.'},
  {id:'tanaka',n:'Hiro Tanaka',e:'🗻',col:'#C84B31',st:'Megaproject king',d:'Builds airports, bridges and the towers beside them.'}]};
const lgI=()=>S.lg||0;
const LGM=[.7,1.15,1.7,2.5,3.8];
function lgInit(lg){const me=Math.max(netWorth(),2e6);S.lgb=LGT[lg].map((t,i)=>{const w=me*LGM[i]*(.9+R()*.2);return {id:t.id,w,cap:w*(3+R()*2)*(lg===3?1.6:1),g:.0045+R()*.0035}})}
const gLT=id=>{for(const k in LGT){const t=LGT[k].find(x=>x.id===id);if(t)return t}return null};
function lgBoard(){return (S.lgb||[]).map(x=>{const t=gLT(x.id);return {id:x.id,n:t.n,e:t.e,col:t.col,st:t.st,w:x.w}}).concat([{id:'me',n:'You',e:'⭐',col:'#2E7D4F',st:LV[S.lv].n,w:netWorth()}]).sort((a,b)=>b.w-a.w)}
const lgPos=()=>lgBoard().findIndex(x=>x.id==='me')+1;
function lgTick(){const me=netWorth();
 if(lgI()>=1)(S.lgb||[]).forEach(x=>{const t=gLT(x.id);let g=x.g*(1-x.w/x.cap)*(.3+R()*1.4);if(me>x.w)g+=.002;x.w=Math.max(x.w*.5,x.w*(1+g));
  if(R()<.006){const up=R()<.55,m=up?1.06+R()*.08:.88+R()*.06;x.w*=m;news(t.e+' '+t.n+(up?pick([' just bought a stadium in another state.',' closed a billion-dollar deal overseas.',' won a huge government housing contract.']):pick([' lost a lawsuit over a collapsed bridge.',' had a tower project cancelled.',' took a hit in a market slump abroad.'])))}
  if(me>x.w*1.3)x.cap*=1.002});
 const first=lgI()===0?richList()[0].id==='me':lgBoard()[0].id==='me';S.top1=first?(S.top1||0)+1:0;
 if(first&&S.top1>=(lgI()===3?8:4)){if(lgI()<3){S.top1=0;promote()}else if(!S.worldNo1){S.worldNo1=S.wk;S.cash+=r500(me*.05);paper('The richest person on Earth','After years of climbing, you are number one in the world.','The whole planet knows your name.','👑');queue({k:'league',lg:4})}}}
function promote(){const lg=lgI()+1;S.lg=lg;lgInit(lg);const rew=r500(netWorth()*.03);S.cash+=rew;S.lgHist=(S.lgHist||[]).concat([{lg,wk:S.wk}]);queue({k:'league',lg,rew});news(LG[lg].ic+' You were promoted to the '+LG[lg].n+' league.')}
function vLeague(){const lg=lgI(),need=lg===3?8:4;
 if(lg===0){const pos=richList().findIndex(x=>x.id==='me')+1;return `<div class="card lgc"><div class="row"><h3 style="flex:1">🏆 League: City</h3><span class="tag">${LG.slice(1).map(l=>l.ic).join(' ')}</span></div><p class="sub">Be <b>#1 in ${esc(S.city.n)}</b> for ${need} weeks in a row and the bigger players will invite you to the <b>Region</b>. Then the Nation, then the World.</p>${pos===1?`<div class="dots">${Array.from({length:need},(_,i)=>`<i class="${i<(S.top1||0)?'on':''}"></i>`).join('')}</div><small class="sub">${S.top1||0} of ${need} weeks at #1</small>`:`<small class="sub">You're #${pos} in town right now.</small>`}</div>`}
 const B=lgBoard(),pos=B.findIndex(x=>x.id==='me')+1;
 return `<div class="card lgc"><div class="row"><h3 style="flex:1">${LG[lg].ic} ${LG[lg].n} league</h3><small class="sub">#${pos} of ${B.length}</small></div>${B.map((x,i)=>`<div class="rl ${x.id==='me'?'me':''}"><span class="rk">${i+1}</span><span class="av" style="background:${x.col}">${x.e}</span><span class="nm"><b>${esc(x.n)}</b><small>${esc(x.st)}</small></span><b>${money(x.w)}</b></div>`).join('')}
 ${lg<3?`<p class="sub">Be #1 here for ${need} weeks in a row to move up to the <b>${LG[lg+1].n}</b>.</p>`:`<p class="sub">${S.worldNo1?'👑 You are the richest person in the world. Can you stay there?':'Be #1 here for 8 weeks to become the richest person on Earth.'}</p>`}${pos===1?`<div class="dots">${Array.from({length:need},(_,i)=>`<i class="${i<(S.top1||0)?'on':''}"></i>`).join('')}</div>`:''}</div>`}
function shLeague(s){if(s.lg===4)return `<div class="center"><div style="font-size:70px">👑</div><small class="sub">World league</small><h2>Richest person on Earth</h2><p class="sub">From a $60k dream to the top of the world. Every tycoon on the planet knows your name.</p></div><button class="btn go" data-a="close">Stay on top</button>`;
 const L=LG[s.lg];return `<div class="center"><div style="font-size:66px">${L.ic}</div><small class="sub">Promotion</small><h2>Welcome to the ${L.n} league</h2><p class="sub">You've outgrown ${s.lg===1?esc(S.city.n):LG[s.lg-1].full}. Five bigger players are waiting for you in ${L.full}.</p>${s.rew?`<div class="big pos">+${money(s.rew,false)}</div><small class="sub">promotion bonus</small>`:''}</div>
 <div class="card">${LGT[s.lg].map(t=>`<div class="vw"><span>${t.e}</span><small><b>${esc(t.n)}</b> · ${esc(t.st)}<br>${esc(t.d)}</small></div>`).join('')}</div>
 <div class="note good">🏗️ New ${s.lg===1?'mega project: <b>Luxury community</b>':'mega projects: <b>Sports stadium</b> and <b>Supertall skyscraper</b>'}${s.lg<3?'':''}. Bigger land plots now appear too.</div><button class="btn go" data-a="close">Let's play bigger</button>`}

/* ---------- mega projects ---------- */
BT.push({id:'community',n:'Luxury community',ic:'🏘️',lv:5,lg:1,far:.5,vm:1.35,cr:.78,wk:220,yld:.045,d:'Forty luxury homes with a gate, a lake and a clubhouse.'},
 {id:'stadium',n:'Sports stadium',ic:'🏟️',lv:5,lg:2,far:.6,vm:.95,cr:.66,wk:200,yld:.085,d:'Sixty thousand fans every weekend. Huge, steady income.'},
 {id:'sky',n:'Supertall skyscraper',ic:'🌇',lv:5,lg:2,far:9,vm:1.28,cr:.86,wk:300,yld:.05,d:'The tallest building in the country, with your name at the top.'});
Object.assign(BH,{community:96,stadium:80,sky:176});Object.assign(LIFT,{community:.03,stadium:.025,sky:.04});
const btLocked=t=>S.lv<t.lv||(t.lg||0)>lgI();
const btLockTxt=t=>(t.lg||0)>lgI()?LG[t.lg].n+' league':LV[t.lv].n;
const _drawB=drawB;drawB=function(t,cx,G,k,wip,rnd){const c=(a,b)=>wip?b:a;
 if(t==='community')return _drawB('home',cx-70*k,G,k*.62,wip,rnd)+_drawB('villa',cx+40*k,G,k*.55,wip,rnd)+_drawB('home',cx+10*k,G-4*k,k*.5,wip,rnd)+(wip?'':`<rect x="${cx-110*k}" y="${G+2*k}" width="${220*k}" height="${5*k}" rx="${2*k}" fill="#5EC3E0"/>`);
 if(t==='stadium'){const w=240*k,h=62*k;return `<ellipse cx="${cx}" cy="${G-h*.45}" rx="${w/2}" ry="${h*.55}" fill="${c('#D9DEE3','#B9B6AF')}"/><ellipse cx="${cx}" cy="${G-h*.58}" rx="${w*.4}" ry="${h*.3}" fill="${c('#4E9A57','#A5A29B')}"/><rect x="${cx-w/2}" y="${G-h*.45}" width="${w}" height="${h*.45}" fill="${c('#C7CDD3','#A5A29B')}"/>`+(wip?'':[-.42,.42].map(f=>`<rect x="${cx+f*w-2*k}" y="${G-h*1.5}" width="${4*k}" height="${h*1.05}" fill="#7A858C"/><rect x="${cx+f*w-9*k}" y="${G-h*1.55}" width="${18*k}" height="${7*k}" fill="#FFF3C9"/>`).join(''))}
 if(t==='sky'){const w=52*k,h=170*k,x=cx-w/2,y=G-h;let s=`<path d="M${x} ${G} L${x+w*.12} ${y+20*k} L${cx} ${y} L${x+w*.88} ${y+20*k} L${x+w} ${G}Z" fill="${c('#3E6E8E','#B9B6AF')}"/>`;for(let f=1;f<24;f++)s+=`<line x1="${x+w*.06}" x2="${x+w*.94}" y1="${G-f*h/24}" y2="${G-f*h/24}" stroke="${c('#8FC0DB','#C9C5BC')}" stroke-width="${k}"/>`;return s+(wip?'':`<rect x="${cx-k}" y="${y-26*k}" width="${2*k}" height="${26*k}" fill="#33454F"/><circle cx="${cx}" cy="${y-27*k}" r="${2.5*k}" fill="#F2B705"/>`)}
 return _drawB(t,cx,G,k,wip,rnd)};
const _plotsTick=plotsTick;plotsTick=function(){_plotsTick();if(lgI()>=1&&!S.plots.some(p=>p.mega)&&R()<.25){const ns=unlockedNB(),p=genPlot(pick(ns.slice(-3)).id);p.lot*=4;p.ask=r500(p.ask*3.6);p.mega=1;S.plots.push(p);news('📐 A huge mega-plot is for sale at '+p.addr+'. Room for something enormous.')}};
const _startBuild4=startBuild;startBuild=function(d,t,ql){const T=gBT(t);if(T&&(T.lg||0)>lgI()){toast('🔒 Unlocks in the '+LG[T.lg].n+' league.');return}_startBuild4(d,t,ql)};

/* ---------- saves ---------- */
const _mig2=mig;mig=function(s){s=_mig2(s);s.lg=s.lg||0;s.lgb=s.lgb||[];s.top1=s.top1||0;return s};
ACH.push(['lg1','Going regional','Reach the Region league.',()=>lgI()>=1],['lg2','National name','Reach the Nation league.',()=>lgI()>=2],['lg3','Global player','Reach the World league.',()=>lgI()>=3],['world1','Number one','Become the richest person in the world.',()=>!!S.worldNo1]);
