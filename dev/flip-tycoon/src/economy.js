/* ===== v3.9 Economic cycles with warnings =====
   calm → warning (3-6 weeks of signs in the news and from your right-hand) → active (12-26 weeks) → calm (40-80 weeks)
   Boom: prices climb, buyers keen, building costs up.     Recession: prices fall, buyers scarce, banks lend less, rents up, bargains.
   Rate shock: interest climbs 2 points, desperate sellers.  Tourism boom: Ocean Drive and Lakeside soar, rents up. */
const ECO={
 boom:{n:'Housing boom',ic:'🚀',warn:4,len:[12,18],sign:['Bonuses are up and listings are scarce. Analysts expect a housing boom.','Mortgage applications hit a record. A boom looks close.','Estate agents report bidding wars starting. Prices may be about to take off.'],
  tip:'Buy now while prices are still normal. Sell into the boom, when buyers pay the most.',start:'Prices are rising across the city and buyers are keen. Building costs are up too.',end:'The boom is cooling. Prices have stopped climbing.'},
 rec:{n:'Recession',ic:'📉',warn:5,len:[16,24],sign:['Factories are cutting shifts. Economists warn of a recession.','A weak jobs report has buyers nervous. A downturn may be coming.','Banks are quietly tightening lending rules. Trouble ahead.'],
  tip:'Sell what you can now, and keep cash. When prices fall, you\'ll be the one buying bargains. Renting out is safer than selling during a recession.',start:'Prices are falling, buyers are scarce and banks lend less. Rents are up, and desperate sellers are offering bargains.',end:'The recession is over. Buyers are coming back.'},
 rate:{n:'Interest rate shock',ic:'🏦',warn:4,len:[16,22],sign:['The central bank signals interest rate rises over the coming weeks.','Inflation is running hot. Rate rises look certain.','Bond markets are bracing for higher interest rates.'],
  tip:'Pay down your loans before rates climb. Cash buyers will find desperate sellers.',start:'Interest rates jumped. Loans cost more, and over-borrowed owners are selling cheap.',end:'Rates are easing back towards normal.'},
 tour:{n:'Tourism boom',ic:'🏖️',warn:3,len:[16,22],sign:['Airlines are adding flights to the city. A tourism boom is expected.','A travel magazine just named the city "Destination of the Year".','Hotel bookings for next season are up 40%.'],
  tip:'Ocean Drive and Lakeside will be hot. Buy there early. Hotels and rentals will earn more.',start:'Tourists are pouring in. Ocean Drive and Lakeside prices are climbing and rents are up.',end:'The tourist season is winding down.'}};
function ecoS(){S.eco=S.eco||{ph:'calm',next:45+Math.floor(R()*20)};return S.eco}
const ecoOn=()=>{const e=S.eco;return !!e&&e.ph==='active'};
const ecoK=k=>ecoOn()&&S.eco.k===k;
function ecoDem(nb){return ecoK('boom')?.08:ecoK('rec')?-.1:ecoK('tour')&&(nb==='ocean'||nb==='lake')?.06:0}
function ecoOff(nb){return ecoK('boom')?.03:ecoK('rec')?-.04:0}
function ecoRent(){return ecoK('rec')?1.1:ecoK('tour')?1.12:1}
const _maxLoanE=maxLoan;maxLoan=function(p){return Math.round(_maxLoanE(p)*(ecoK('rec')?.82:1))};
const _creditLeftE=creditLeft;creditLeft=function(){return Math.round(_creditLeftE()*(ecoK('rec')?.75:1))};
function ecoTick(){const e=ecoS(),w=S.wk;
 if(e.ph==='calm'){if(w>=e.next){const ks=Object.keys(ECO),wt={boom:3,rec:2.4,rate:1.8,tour:S.lv>=3?1.6:0};let t=ks.reduce((a,k)=>a+wt[k],0)*R(),k=ks[0];for(const q of ks){t-=wt[q];if(t<=0){k=q;break}}
   Object.assign(e,{ph:'warn',k,start:w+ECO[k].warn,len:ECO[k].len[0]+Math.floor(R()*(ECO[k].len[1]-ECO[k].len[0]))});ecoWarn(true)}return}
 const C=ECO[e.k];
 if(e.ph==='warn'){if(w>=e.start){e.ph='active';e.r0=S.rate;paper(C.n+' hits the city',C.start,'Lasts about '+e.len+' weeks'+(typeof rt==='function'?' ('+rt(e.len)+')':'')+'.',C.ic)}else if(R()<.5)news('📊 '+pickNR('es'+e.k,C.sign));return}
 if(w>=e.start+e.len){e.ph='calm';e.next=w+40+Math.floor(R()*40);e.done=(e.done||0)+1;news(C.ic+' '+C.end);if(e.k==='rate')S.rate=clamp(S.rate-.01,.035,.1);return}
 const i=w-e.start;
 if(e.k==='boom'){NB.forEach(n=>bump(n.id,1.007));S.cm={m:1.1,until:w+2}}
 if(e.k==='rec'){if(i<e.len*.7)NB.forEach(n=>bump(n.id,.993));if(R()<.35)ecoBargain()}
 if(e.k==='rate'){if(i<5)S.rate=clamp(S.rate+.005,.035,.12);if(R()<.3)ecoBargain()}
 if(e.k==='tour'){['ocean','lake'].forEach(nb=>bump(nb,1.01))}}
function ecoBargain(){const L=unlockedNB();if(!L.length)return;const nb=pick(L).id,h=genHouse(nb);h.ask=r500(value(h,1)*(.78+R()*.08));h.mot=1;S.market.unshift(h);news(`🏷️ A desperate seller in ${gNB(nb).n} slashed the price on ${h.addr}.`)}
function ecoWarn(first){const e=S.eco,C=ECO[e.k],wk=Math.max(1,e.start-S.wk);
 tell('eco',0,{av:asL(),col:'#2E7D4F',who:asN(),role:'Your right-hand',msgs:[pickNR('eso',["Heads up. Something's coming.","I've been reading the financial pages. We need to talk.","Big picture time."]),pickNR('es'+e.k,C.sign),C.tip,{card:`<span>${C.ic}</span><div><b>Forecast: ${C.n}</b><small>Expected in about ${wk} weeks${typeof rt==='function'?' ('+rt(wk)+')':''}</small></div>`}],ops:[['Thanks, I\'ll prepare.','ok']],force:1});news('📊 Forecast: '+C.n.toLowerCase()+' expected in about '+wk+' weeks.')}
function vEco(){const e=S.eco;if(!e||e.ph==='calm')return '';const C=ECO[e.k];
 if(e.ph==='warn'){const wk=Math.max(1,e.start-S.wk);return `<div class="note">📊 <b>Forecast: ${C.n}</b> expected in about ${wk} week${wk>1?'s':''}. ${C.tip}</div>`}
 const left=Math.max(1,e.start+e.len-S.wk);return `<div class="note">${C.ic} <b>${C.n}</b>, about ${left} more week${left>1?'s':''}. ${C.start}</div>`}
const _vMarketE2=vMarket;vMarket=function(){return vEco()+_vMarketE2()};
const _nextWeekE2=nextWeek;nextWeek=function(){_nextWeekE2();try{ecoTick()}catch(e){reportErr(e)}};
const _storyActE=storyAct;storyAct=function(s,a){if(s.arc==='eco')return null;return _storyActE(s,a)};
