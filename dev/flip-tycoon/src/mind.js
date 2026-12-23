/* ===== v3.6 The city's mind: variety, memory, a living rival cast, and an assistant who learns =====
   pickNR    never repeats a line until most of the pool has been used (per pool, saved in S.nr)
   rmem      every rival remembers you: houses you snatched, duels, bidding wars, replies
   rank news rivals react when you pass them on the Rich List, or when they pass you
   avaCal    your right-hand compares her estimates with your real results and adjusts */
function pickNR(key,arr){if(!arr||!arr.length)return '';S.nr=S.nr||{};const h=S.nr[key]=S.nr[key]||[],keep=Math.max(1,Math.floor(arr.length*.7));
 const opts=arr.map((_,i)=>i).filter(i=>!h.includes(i)),i=opts.length?opts[Math.floor(R()*opts.length)]:Math.floor(R()*arr.length);h.push(i);while(h.length>keep)h.shift();return arr[i]}
function rm(id){S.rmem=S.rmem||{};return S.rmem[id]=S.rmem[id]||{steal:0,duelW:0,duelL:0,war:0,cocky:0,kind:0,rk:0,last:0}}
const fn1=r=>sh1(r).replace(/^the /,'The ');

/* ---------- bigger pools ---------- */
CREWP.push('The plumber found a burst pipe behind the kitchen wall.','Someone stole the copper wiring overnight.','The paint colour came out three shades too dark.','A neighbour complained about the noise. Work paused for a day.','The roofer fell ill. The team is a man down.','The cabinets were delivered to the wrong address.','The foreman found asbestos in the old ceiling.','A wasp nest in the attic stopped work for two days.','The concrete mixer broke down mid-pour.','Half the crew went to a cousin\'s wedding.','The new windows are the wrong size.','The skip lorry blocked the street and the council fined you.','A pipe burst in the cold snap.','The tiler quit after an argument with the electrician.','The hardwood floor arrived warped.');
const TENANT=[a=>`"We love this house. Our kids are settled here. Would you sell it to us for ${a}? No agents, no fees."`,
 a=>`"We've been saving for years and the bank finally said yes. Would you take ${a} for the house? We'd look after it forever."`,
 a=>`"My mum's moving in with us and we never want to leave. Could we buy it from you? We can do ${a}, no agents."`,
 a=>`"This street feels like home now. If you'd ever sell, we'd pay ${a}. Cash ready, no fuss."`,
 a=>`"We got married in the garden last summer. We'd love to own it. Is ${a} fair?"`];
const DUELWIN=['"Fine. Enjoy it. It won\'t happen again."','"Lucky. Rematch soon."','"...I need a drink."','"Take the money. I\'m taking notes."','"Well played. I hate saying that."','"Next time I won\'t go easy on you."','"You got me. This round."'];
const DUELLOSE=['"Pleasure doing business."','"Better luck next time, rookie."','"I\'ll put your money to good use."','"That\'s how it\'s done."','"Don\'t take it personally. Actually, do."','"Want a rematch? I could use the cash."'];

/* personality voice for Rich List moments: [they pass you, you pass them] */
const VOICE={'Auction king':[['"Hammer\'s down. I\'m ahead of you now."','"Sold, to the man in first place. That\'s me."'],['"Enjoy it while it lasts. Auctions are my game."','"You outbid me on the Rich List? Cute."']],
 'Demolition queen':[['"Knocked you down a place. Nothing personal."','"I just bulldozed past you. Watch your back."'],['"Pass me? I\'ll tear that lead down brick by brick."','"Fine. I build faster than I lose."']],
 'Design flipper':[['"Taste wins. I\'m ahead of you now. 💅"','"Nice try. My kitchens just moved me up."'],['"Ahead of me? With those paint colours?"','"Hmm. You\'re better than I thought. Annoying."']],
 'Eco renovator':[['"Green is the new gold. I just passed you. 🌱"','"Solar panels pay off. I\'m ahead now."'],['"Congrats. Try a heat pump next time, you\'ll go further."','"Fair play. The planet still prefers my houses."']],
 'Landlord queen':[['"My tenants just paid me past you. Rent wins."','"Steady income beats your flipping. I\'m ahead."'],['"You passed me? My rent cheques will fix that."','"Enjoy it. My tenants pay me every single week."']],
 'Luxury queen':[['"Darling, I\'m ahead of you now. Do keep up. 🥂"','"Marble beats laminate. I just passed you."'],['"Ahead of me? How... unexpected."','"Don\'t get comfortable, sweetie."']],
 'Old money':[['"My family has owned this town for a century. Back where I belong."','"Patience, young one. I\'m ahead again."'],['"New money moves fast. It also burns fast."','"Congratulations. Grandfather would be furious."']],
 'Ruthless tycoon':[['"Out of my way. I\'m ahead of you now."','"I just took your place. I\'ll take more."'],['"You passed me. That\'s a mistake."','"Enjoy the view. I\'m coming for it."']],
 'Tech billionaire':[['"My algorithm just passed you. 📈"','"Data beats gut feeling. I\'m ahead."'],['"Interesting. My model didn\'t predict you. Updating."','"You beat my forecast. Respect. For now."']],
 'Wreck hunters':[['"We found cheaper wrecks than you. We\'re ahead now!"','"Twin power! We just passed you."'],['"Hey, slow down! We were here first!"','"You passed us? Both of us? Rude."']]};
const VOICE_GEN=[['"I\'m ahead of you now. Get used to it."','"Passed you. Didn\'t even break a sweat."'],['"Enjoy first place. I\'m right behind you."','"You passed me. I\'ll be back."']];

/* ---------- rival memory hooks ---------- */
const _buyM=buy;buy=function(h,price,useLoan){let ev=null;try{ev=_evalDealM(h)}catch(_){}const rv=h.rv,r=_buyM.apply(this,arguments);
 if(S.owned.includes(h)){if(ev&&ev.p>2000)h.avaP=ev.p;if(rv){const m=rm(rv);m.steal++;m.last=S.wk;stealTalk(h,rv)}}return r};
function stealTalk(h,id){const r=gRV(id),m=rm(id);if(!r||id===S.nem||R()>.45)return;
 const L=m.steal>=3?[`"That's ${m.steal} houses you've taken from me now. I'm keeping count."`,`"Again? That's number ${m.steal}. You're making this personal."`]
  :m.steal===2?[`"Twice now. ${h.addr} was mine. Don't make it three."`,`"Two houses. You're starting to annoy me."`]
  :[`"${h.addr} was mine. I'll remember that."`,`"You snatched ${h.addr} from under my nose. Bold."`,`"I had my eye on ${h.addr}. Well played. This time."`];
 tell('rv',0,{av:r.e,col:r.col,who:r.n,role:'Rival · '+r.st,msgs:[pickNR('steal'+id,L)],ops:[['Business is business.','kind'],['Sorry, not sorry. 😏','cocky']],rid:id})}
const _duelEndM=duelEnd;duelEnd=function(res){const d=S.duel;if(d){const m=rm(d.rv);if(res==='win')m.duelW++;else m.duelL++;m.last=S.wk}return _duelEndM(res)};

/* ---------- rivals react to the Rich List ---------- */
function rankTick(){const L=richList(),me=L.findIndex(x=>x.id==='me'),above=L.slice(0,me).map(x=>x.id),prev=S.rkAbove;S.rkAbove=above;if(!prev||S.wk<8)return;
 const passed=prev.filter(id=>!above.includes(id)),passer=above.filter(id=>!prev.includes(id));
 const pickOne=a=>a.filter(id=>{const m=rm(id);return S.wk-(m.rk||0)>=20}).sort((a,b)=>(S.heat[b]||0)-(S.heat[a]||0))[0];
 let id=pickOne(passer),mode=0;if(!id){id=pickOne(passed);mode=1}if(!id)return;const r=gRV(id);if(!r)return;const m=rm(id),V=(VOICE[r.st]||VOICE_GEN)[mode];
 const extra=m.steal>=2&&mode===1?`And you took ${m.steal} of my houses to get here.`:m.duelW>m.duelL&&mode===0?`Remember our duel? I do.`:m.duelL>m.duelW&&mode===1?`Beating me in a duel wasn't enough?`:null;
 if(tell('rk',mode,{av:r.e,col:r.col,who:r.n,role:mode?'Just dropped below you':'Just passed you on the Rich List',msgs:[pickNR('rk'+id+mode,V),...(extra?[extra]:[]),{n:mode?`You're now #${me+1} on the Rich List, ahead of ${fn1(r)}.`:`${fn1(r)} is now #${L.findIndex(x=>x.id===id)+1}. You're #${me+1}.`}],
  ops:mode?[['See you at the top. 😎','cocky'],['You played well.','kind']]:[['Enjoy it while it lasts.','cocky'],['Congrats. Fair and square.','kind']],rid:id}))m.rk=S.wk}
/* replies change the relationship */
const _storyActM=storyAct;storyAct=function(s,a){if((s.arc==='rk'||s.arc==='rv')&&s.rid){const m=rm(s.rid);if(a==='cocky'){m.cocky++;heatAdd(s.rid,1.5);toast('🔥 '+fn1(gRV(s.rid))+' won\'t forget that.')}else if(a==='kind'){m.kind++;S.heat[s.rid]=Math.max(0,(S.heat[s.rid]||0)-1);const f=favNB();if(f&&typeof addInf==='function')addInf(f,1);toast('🤝 Word gets around that you\'re a gracious rival.')}return null}return _storyActM(s,a)};

/* ---------- memory in the nemesis voice ---------- */
const _nemTauntM=nemTaunt;nemTaunt=function(sheet){const r=gRV(S.nem);if(!r)return _nemTauntM(sheet);const m=rm(S.nem),T=[];
 if(m.steal>=2)T.push(`"${m.steal} houses. You've taken ${m.steal} houses from me. I haven't forgotten one."`);
 if(m.duelW>0)T.push(`"I still think about that duel I won. Do you?"`,`"Remember who won our duel? I do. Every day."`);if(m.duelL>0)T.push(`"You beat me in a duel once. Once."`,`"That duel was a fluke and we both know it."`,`"I've been practising since our duel. Just saying."`);
 if(m.cocky>=2)T.push(`"Still talking big? Let's see your numbers this quarter."`);if(m.kind>=2)T.push(`"You're polite. I'll give you that. It won't save you."`);
 if(T.length&&R()<.3){const t=pickNR('nemm',T);if(sheet)tell('msg',0,{av:r.e,col:r.col,who:r.n,role:'New message',t,ops:[['Ignore','ok']],msg:1});else news(r.e+' '+r.n+': '+t);return}
 return _nemTauntM(sheet)};

/* ---------- your right-hand learns from your results ---------- */
const _evalDealM=evalDeal;
function avaCal(){const c=S.avaCal;return c&&c.n>=3?clamp(1+(c.r-1)*.8,.75,1.5):1}
evalDeal=function(h){const e=_evalDealM(h),c=avaCal();if(c!==1&&e.p>0){const d=Math.round(e.p*(c-1));e.p+=d;e.v=r500(e.v+d)}return e};
const _sellM=sell;sell=function(h,o){const p=h.avaP,cost=(h.paid||0)+(h.spent||0);const r=_sellM.apply(this,arguments);
 if(p>2000&&o&&o.amt){const fee=o.nofee?0:agentFee(o.amt),act=o.amt-fee-cost,ratio=clamp(act/p,.5,2),c=S.avaCal=S.avaCal||{n:0,r:1};c.r=c.n?c.r*.75+ratio*.25:ratio;c.n++}return r};
function avaNote(){const c=S.avaCal;if(!c||c.n<3)return '';const k=avaCal();return k>1.05?` I've adjusted this: you usually beat my estimates by about ${Math.round((c.r-1)*100)}%.`:k<.95?` I've lowered this a little. Your last flips came in under my estimates.`:''}

/* ---------- weekly ---------- */
const _nextWeekM=nextWeek;nextWeek=function(){_nextWeekM();try{rankTick()}catch(e){reportErr(e)}};
function warLine(r,nb){const m=rm(r.id),n=gNB(nb).n,L=['"You\'re getting too big for this town."',`"${n} was mine before you showed up. Time to remind you."`,`"I've cleared my calendar. It's you and me in ${n}."`,`"Every house in ${n} for six weeks? Mine. Try and stop me."`,`"You've had your fun. Now I'm serious."`,`"Let's find out who really runs ${n}."`];
 if(m.steal>=2)L.push(`"You took ${m.steal} houses from me. Now I take ${n}."`);if(m.duelL>0)L.push(`"You beat me in a duel. Let's see you beat my wallet."`);if(m.war>0)L.push(`"Round ${m.war+1}. I learned from the last one."`);if(m.cocky>=2)L.push(`"All that big talk. Time to back it up."`);
 m.war++;m.last=S.wk;return pickNR('war'+r.id,L)}
/* ---------- fresher headlines and finds ---------- */
const PAPERALT={'Property boom!':['Property boom!','Buyers go wild','Bidding frenzy sweeps the city','House prices jump overnight'],
 'Housing market wobbles':['Housing market wobbles','Buyers get cold feet','Prices slip as nerves set in','A chilly week for sellers'],
 'Lumber prices soar':['Lumber prices soar','Timber shortage hits builders','Wood costs climb again'],
 'Builders walk out':['Builders walk out','Construction crews on strike','Hard hats down across the city'],
 'Mega deal!':['Mega deal!','Biggest sale of the year','A deal the whole city is talking about'],
 'Sabotage scandal!':['Sabotage scandal!','Dirty tricks in the property game','Rival caught red-handed']};
const _paperM=paper;paper=function(h,sub,eff,ic){const A=PAPERALT[h];return _paperM(A?pickNR('pp'+h,A):h,sub,eff,ic)};
const DIGFINDS=['The diggers just hit 200-year-old stone foundations under your site.','The excavator broke into a sealed Victorian well full of old bottles.','Your crew found old tram tracks and a stone platform buried under the lot.','The digger opened a bricked-up 1920s cellar, with a bar still inside.','The crew found a buried wall made of hand-cut stone. An archaeologist would love this.','The foundations hit a layer of old pottery and coins.'];
const _tellM=tell;tell=function(arc,step,o){if(arc==='her'&&o&&typeof o.t==='string'&&o.t.indexOf('The diggers just hit 200-year-old')===0){o.t=o.t.replace('The diggers just hit 200-year-old stone foundations under your site.',pickNR("find",DIGFINDS))}return _tellM(arc,step,o)};
const GRACE1=["I talked to the bank. Because you've always paid on time, they'll refund your interest for the next 6 weeks. Use the breathing room.","Good news. I called in a favour at the bank. No interest for 6 weeks. Let's make it count.","The bank manager owes me one. Your interest is refunded for the next 6 weeks. Breathe.","I showed the bank your track record. They've paused your interest for 6 weeks."];
const GRACE2=["Money is tight. I got the bank to refund your interest for 6 weeks. Buy a cheap house, fix it fast, and we'll be fine.","Tough patch. I've bought us 6 weeks with no interest. One quick, cheap flip and we're back on track.","Don't panic. The bank agreed to 6 weeks without interest. Let's find a small, safe deal.","I sorted the bank: 6 interest-free weeks. Keep it simple: buy cheap, fix fast, sell."];
