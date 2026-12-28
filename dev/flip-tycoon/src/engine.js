/* ================= CURB APPEAL: data ================= */
'use strict';
const GAME_VER='4.1.14',SAVE='flip1';
const CUR={USD:{s:'$',r:1,m:0},EUR:{s:'€',r:.92,m:1},GBP:{s:'£',r:.79,m:1},AUD:{s:'A$',r:1.52,m:1}};
const NB=[
 {id:'rust',n:'Rust Row',d:'Old worker cottages by the rail yard. Cheap, slow buyers.',ppsf:72,lab:.63,lux:.3,dem:.8,lv:1},
 {id:'maple',n:'Maple Heights',d:'Leafy family streets. Steady buyers who love a good kitchen.',ppsf:128,lab:1,lux:.5,dem:1,lv:1},
 {id:'old',n:'Old Town',d:'Historic homes near the square. Character sells.',ppsf:205,lab:1.46,lux:.8,dem:1.05,lv:2},
 {id:'lake',n:'Lakeside',d:'Water views and weekend boats. Upgrades pay off.',ppsf:300,lab:1.98,lux:1,dem:1.05,lv:3},
 {id:'hill',n:'Hillcrest',d:'Big lots, gated drives, picky buyers.',ppsf:430,lab:2.6,lux:1.25,dem:.95,lv:4},
 {id:'ocean',n:'Ocean Drive',d:'Beachfront mansions. Luxury or nothing.',ppsf:660,lab:3.7,lux:1.5,dem:.9,lv:5}];
const COMP=[
 {k:'roof',n:'Roof',ic:'🏠',w:.12,c:5},{k:'kitchen',n:'Kitchen',ic:'🍳',w:.19,c:8},{k:'bath',n:'Bathrooms',ic:'🛁',w:.14,c:5},
 {k:'floors',n:'Floors',ic:'🪵',w:.1,c:5},{k:'paint',n:'Paint',ic:'🎨',w:.08,c:2},{k:'garden',n:'Garden and curb',ic:'🌳',w:.09,c:2.5},
 {k:'plumb',n:'Plumbing',ic:'🚿',w:.09,c:3},{k:'elec',n:'Electrics',ic:'💡',w:.09,c:3},{k:'found',n:'Foundation',ic:'🧱',w:.1,c:6}];
const NOLUX=['plumb','elec','found'];
const QN=['Basic','Standard','Luxury'];
const STYLE=[
 {id:'cottage',n:'Cottage',st:1,roof:'steep',w:.62,chim:1,porch:0,gar:0,sq:[700,1100]},
 {id:'bung',n:'Bungalow',st:1,roof:'gable',w:.7,chim:0,porch:1,gar:0,sq:[900,1500]},
 {id:'ranch',n:'Ranch',st:1,roof:'hip',w:.86,chim:1,porch:0,gar:1,sq:[1200,2000]},
 {id:'col',n:'Colonial',st:2,roof:'gable',w:.72,chim:1,porch:0,gar:0,sq:[1700,2800]},
 {id:'vic',n:'Victorian',st:2,roof:'steep',w:.66,chim:1,porch:1,gar:0,tur:1,sq:[1800,3200]},
 {id:'mod',n:'Modern',st:2,roof:'flat',w:.84,chim:0,porch:0,gar:1,sq:[2000,3800]},
 {id:'beach',n:'Beach house',st:2,roof:'hip',w:.8,chim:0,porch:1,gar:0,stilt:1,sq:[1800,4200]}];
const NBSTY={rust:['cottage','bung','ranch'],maple:['bung','ranch','col'],old:['vic','col','cottage','bung'],lake:['col','mod','ranch','vic'],hill:['mod','col','vic'],ocean:['beach','mod']};
const COLORS=['#C9D6DF','#E8D8B8','#B9CFB2','#D9B8A8','#F0E3C6','#BFC8D6','#D6C2D9','#E9C9A1','#A9C2C9','#E4E1D6'];
const TRIM=['#FFFFFF','#2F3A40','#7B4B2A','#FFFFFF','#3E5A48'];
const ROOFC=['#4A4F55','#6B3F2C','#38424A','#7A5B45','#2F3A40'];
const ISSUES=[
 {k:'termite',n:'Termites in the floor beams',c:'floors',cost:.035,wk:1,hit:30},
 {k:'mould',n:'Black mould behind the bathroom walls',c:'bath',cost:.03,wk:1,hit:35},
 {k:'wiring',n:'Old knob-and-tube wiring',c:'elec',cost:.03,wk:1,hit:40},
 {k:'leak',n:'A slow roof leak has rotted the attic',c:'roof',cost:.03,wk:1,hit:30},
 {k:'crack',n:'A crack in the foundation',c:'found',cost:.06,wk:2,hit:40},
 {k:'pipes',n:'Burst pipes under the slab',c:'plumb',cost:.035,wk:1,hit:35},
 {k:'asb',n:'Asbestos in the old ceiling',c:'kitchen',cost:.04,wk:1,hit:20}];
const LV=[
 {n:'Weekend Flipper',w:0,f:0},{n:'Local Investor',w:160000,f:2},{n:'Renovation Pro',w:420000,f:5},
 {n:'Property Developer',w:1100000,f:9},{n:'Real Estate Mogul',w:3000000,f:14},{n:'Property Tycoon',w:9000000,f:22},{n:'Real Estate Legend',w:25000000,f:32}];
const PERK=['','You can now hire staff in Company.','Land and construction unlocked. Build family homes. The bank lends 75%.','You can build luxury villas and apartment blocks.','You can build hotels and shopping centres. Top-level staff unlocked.','You can build office towers and luxury towers.','The whole city knows your name. You made it.'];
const CREWC=[0,25000,90000,260000,700000];
const FIRST=['Dave','Linda','Marco','Priya','Tom','Grace','Hank','Sofia','Owen','Mia','Raj','Ellie','Jack','Chloe','Ben','Nora','Luca','Ava','Sam','Zoe'];
const LAST=['Miller','Brooks','Russo','Patel','Walsh','Nguyen','Carter','Silva','Hughes','Kowalski','Becker','Murphy','Rossi','Jensen','Cohen','Dubois','Fraser','Okafor'];
const REASON=['Divorce sale, wants it gone fast.','Inherited it and lives overseas.','Retiring to the coast.','Bank repossession.','Moving for a new job.','Landlord tired of tenants.','Estate sale after 40 years.','Behind on payments.','Upsizing for twins.','Just wants a quick, clean deal.'];
const STREET=['Elm','Oak','Pine','Cedar','Birch','Willow','Main','Mill','Harbor','Station','Chapel','Park','Ridge','Shore','Laurel','Aspen','Bay','Grove','Church','King'];
const SUF=['St','Ave','Rd','Lane','Way','Ct','Drive','Place'];

/* ================= helpers ================= */
const $=id=>document.getElementById(id);
const R=Math.random,ri=(a,b)=>Math.floor(a+R()*(b-a+1)),pick=a=>a[Math.floor(R()*a.length)],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const gNB=id=>NB.find(n=>n.id===id),gST=id=>STYLE.find(s=>s.id===id),gC=k=>COMP.find(c=>c.k===k);
const cu=()=>CUR[S.cur]||CUR.USD;
function money(v,sh){const c=cu(),x=v*c.r,a=Math.abs(x),sg=x<0?'−':'';
 if(sh!==false&&a>=1e9)return sg+c.s+(a/1e9).toFixed(a>=1e10?1:2).replace(/\.?0+$/,'')+'B';
 if(sh===false&&a>=1e9)return sg+c.s+(a/1e9).toFixed(2).replace(/\.?0+$/,'')+' billion';
 if(sh!==false&&a>=1e6)return sg+c.s+(a/1e6).toFixed(a>=1e7?1:2).replace(/\.?0+$/,'')+'M';
 if(sh!==false&&a>=1e4)return sg+c.s+Math.round(a/1000)+'k';
 return sg+c.s+Math.round(a).toLocaleString('en-US')}
const area=sq=>cu().m?Math.round(sq*.0929)+' m²':sq.toLocaleString('en-US')+' sq ft';
const r500=v=>Math.round(v/500)*500;
let uid=Date.now()%1e6;const nid=()=>++uid;

/* ================= state ================= */
let S=null;const UI={tab:'market',sheet:null,nb:'all'};
function fresh(cur){return aiInit({v:2,ver:GAME_VER,cur:cur||'USD',wk:1,cash:60000,debt:0,mkt:Object.fromEntries(NB.map(n=>[n.id,1])),rate:.065,
 market:[],owned:[],crews:1,speed:0,rep:0,flips:0,profit:0,best:0,lv:0,log:[],ach:{},news:[],mute:0,seen:0,started:0,rv:rivalsInit(),dev:[],plots:[],staff:{},con:[],inf:{},passed:[],streak:0,acq:[],trend:{},amb:{},city:genCity(),
 stat:{bought:0,sold:0,rented:0,inspect:0,auctions:0,finds:0,builds:0,built:0,con:0,steal:0,beat:0,renos:0}})}
function save(){try{localStorage.setItem(SAVE,JSON.stringify(S));save.warned=0}catch(e){if(!save.warned){save.warned=1;try{toast('⚠️ Your game could not be saved: phone storage is full. Copy a backup code in Company.')}catch(_){}}}}
function load(){try{const s=JSON.parse(localStorage.getItem(SAVE));if(s&&(s.v===1||s.v===2))return mig(s)}catch(e){}return null}

/* ================= house model ================= */
function cond(h){return COMP.reduce((a,c)=>a+c.w*h.c[c.k],0)/100}
function qbonus(h){const n=gNB(h.nb);return 1+COMP.reduce((a,c)=>a+c.w*(h.q[c.k]===1?.15:h.q[c.k]===2?.15+.3*n.lux:0),0)}
function value(h,raw){const n=gNB(h.nb),base=n.ppsf*h.sq*S.mkt[h.nb];let v=base*(.55+.6*cond(h))*qbonus(h)*(1+(h.vb||0));if(h.pool)v*=1+.06*n.lux;if(!raw)v-= (h.iss||[]).filter(i=>!i.fixed&&i.known).reduce((a,i)=>a+i.cost*base,0);return Math.max(base*.3,v)}
function trueValue(h){const n=gNB(h.nb),base=n.ppsf*h.sq*S.mkt[h.nb];return value(h,1)-(h.iss||[]).filter(i=>!i.fixed).reduce((a,i)=>a+i.cost*base,0)}
function addr(){return ri(4,980)+' '+pick(STREET)+' '+pick(SUF)}
function genHouse(nbId,opt){opt=opt||{};const nb=gNB(nbId),sty=gST(pick(NBSTY[nbId])),sq=(S&&(S.lv||0)<=1&&!opt.big)?Math.round(ri(550,900)/10)*10:Math.round(ri(sty.sq[0],sty.sq[1])/10)*10;
 const lo=opt.wreck?5:15,hi=opt.wreck?45:70,c={};COMP.forEach(x=>c[x.k]=ri(lo,hi));
 if(R()<.25){const k=pick(COMP).k;c[k]=ri(70,90)}
 const q={};COMP.forEach(x=>q[x.k]=0);
 const h={id:nid(),nb:nbId,sty:sty.id,sq,beds:clamp(Math.round(sq/520)+ri(0,1),1,7),baths:clamp(Math.round(sq/900)+ri(0,1),1,5),addr:addr(),
  col:pick(COLORS),trim:pick(TRIM),rc:pick(ROOFC),c,q,iss:[],seller:pick(FIRST)+' '+pick(LAST),why:pick(REASON),mot:R(),seed:ri(1,9999)};
 const nIss=R()<.55?ri(1,2):R()<.5?1:0;const pool=[...ISSUES].sort(()=>R()-.5);for(let i=0;i<nIss;i++){const x=pool[i];h.iss.push({k:x.k,n:x.n,c:x.c,cost:x.cost,wk:x.wk,hit:x.hit,known:0,fixed:0})}
 addStory(h);const v=value(h,1);h.ask=r500(v*(.86+R()*.12)*(opt.wreck?.92:1));h.list=S?S.wk:1;
 if(opt.auction){h.auc=1;h.ask=r500(v*.62)}
 return h}
function bathsNote(h){return h.beds+' bd · '+h.baths+' ba · '+area(h.sq)}

/* ================= market ================= */
const unlockedNB=()=>NB.filter(n=>n.lv<=S.lv+1);
function refill(){S.market=S.market.filter(h=>S.wk-h.list<9||h.auc);
 const want=7+S.lv;while(S.market.filter(h=>!h.auc).length<want){const ns=unlockedNB(),nb=pick(ns.slice(Math.max(0,ns.length-3)));S.market.push(genHouse(nb.id,{wreck:R()<.25}))}
 if(!S.market.some(h=>h.auc)&&S.wk%3===0){const ns=unlockedNB();S.market.push(genHouse(pick(ns).id,{auction:1,wreck:R()<.5}))}}
function inspect(h){const cost=inspCost(h);if(S.cash<cost)return toast('You need '+money(cost,false)+' for the inspection.');S.cash-=cost;h.insp=1;h.iss.forEach(i=>i.known=1);S.stat.inspect++;cprog('insp');sfx('tick');save();render();renderSheet();
 toast(h.iss.length?'🔍 The inspector found '+h.iss.length+' hidden problem'+(h.iss.length>1?'s':'')+'.':'🔍 Clean report. No hidden problems.')}
const closing=p=>r500(p*.02);
function maxLoan(p){return Math.round(p*ltv())}
/* haggling: seller's floor depends on motivation and how long it has been listed */
function sellerFloor(h){const age=S.wk-h.list;return h.ask*(.97-.13*h.mot-.015*age)*(h.offended?1.04:1)*(h.prom?.93:1)*(h.pers==='stubborn'?1.03:1)*(1-.02*legLv('trust'))}
function offer(h,amt,useLoan){const fl=sellerFloor(h);
 if(h.rv&&amt>=fl&&amt<h.rvAmt){h.tries=(h.tries||0)+1;h.counter=r500(h.rvAmt+Math.max(500,h.ask*.01));h.rvC=1;return 'rival'}
 if(amt>=fl){buy(h,amt,useLoan);return 'yes'}
 h.tries=(h.tries||0)+1;if(h.tries>=3){h.gone=1;S.market=S.market.filter(x=>x!==h);return 'walk'}
 h.counter=r500(Math.max(fl,(amt+h.ask)/2));return 'counter'}
function buy(h,price,useLoan){const cl=closing(price),loan=useLoan&&creditOK()?Math.min(maxLoan(price),Math.max(0,price+cl-S.cash)):0;
 if(S.cash+loan<price+cl)return toast('Not enough cash.');
 S.cash+=loan-price-cl;led('buys',loan-price-cl);S.debt+=loan;h.loan=loan;h.paid=price;h.spent=cl;h.bought=S.wk;h.before={c:{...h.c},q:{...h.q}};h.state='own';h.tasks=[];delete h.counter;delete h.tries;
 S.market=S.market.filter(x=>x!==h);S.owned.push(h);S.stat.bought++;cprog('buy',h.nb);if(h.rv){S.stat.steal++;cprog('steal');news(gRV(h.rv).e+' You beat '+gRV(h.rv).n+' to '+h.addr+'.')}delete h.rv;news('🔑 You bought '+h.addr+' for '+money(price)+'.');sfx('cash');save()}

/* ================= renovation ================= */
function taskCost(h,k,lvl){const c=gC(k),n=gNB(h.nb),mult=k==='bath'?h.baths*.7+.3:1,std=c.c*h.sq*n.lab*mult;
 const m=costMul();if(lvl===0)return r500(Math.max(300,std*.5*(100-h.c[k])/100)*m);if(lvl===1)return r500(std*m);return r500(std*2.6*m)}
const taskWk=lvl=>[2,3.5,5][lvl];
const sizeF=h=>clamp(Math.pow((h&&h.sq||1600)/1600,1),.6,3.2)*(typeof idM==='function'?idM('speed'):1);
const crewsBusy=()=>S.owned.filter(h=>h.state==='reno').length+S.dev.filter(d=>d.state==='build').length;
function planOK(h,k,lvl){if(lvl===0&&h.c[k]>=75)return 0;if(lvl>0&&h.q[k]>=lvl&&h.c[k]>=90)return 0;if(lvl===2&&NOLUX.includes(k))return 0;return 1}
function startReno(h){if(!h.plan||!Object.keys(h.plan).length)return toast('Pick some work first.');if(crewsBusy()>=S.crews)return toast('All your crews are busy. Hire another crew in Company.');
 const cost=planCost(h);if(S.cash<cost)return toast('You need '+money(cost,false)+'.');
 S.cash-=cost;led('reno',-cost);h.spent+=cost;h.tasks=Object.entries(h.plan).map(([k,l])=>({k,l,wk:taskWk(l)*sizeF(h)*(1-S.speed*.2)}));h.plan={};h.state='reno';h.left=Math.max(1,Math.ceil(h.tasks.reduce((a,t)=>a+t.wk,0)));h.total=h.left;sfx('tick');save()}
const planCost=h=>Object.entries(h.plan||{}).reduce((a,[k,l])=>a+taskCost(h,k,l),0);
function finishTask(h,t){if(t.l===0)h.c[t.k]=Math.max(h.c[t.k],ri(74,80));else{h.c[t.k]=t.l===2?100:ri(92,97);h.q[t.k]=Math.max(h.q[t.k],t.l);if(t.l===2)cprog('lux')}
 const is=h.iss.find(i=>i.c===t.k&&!i.fixed);if(is){is.fixed=1;if(!is.known){is.known=1;const base=gNB(h.nb).ppsf*h.sq,extra=r500(is.cost*base*.5);S.cash-=extra;h.spent+=extra;h.left+=is.wk;h.total+=is.wk;queue({k:'surprise',id:h.id,n:is.n,c:extra,wk:is.wk})}}}
function renoTick(h){if(h.state!=='reno')return;crewRoll(h);h.left=Math.max(0,h.left-1);const sum=h.tasks.reduce((a,t)=>a+t.wk,0);let done=(h.total-h.left)/h.total*sum+1e-9;
 h.tasks.forEach(t=>{if(!t.done){done-=t.wk;if(done>=0){t.done=1;finishTask(h,t)}}});
 if(h.left<=0&&h.tasks.every(t=>t.done)){h.state='own';h.lt=h.tasks.filter(t=>t.l>0).length;h.tasks=[];h.reveal=1;h.renoDone=1;const ab=archB();if(ab&&!h.archD){h.vb=(h.vb||0)+ab;h.archD=1}storyDone(h);designDone(h);revAdd(h.nb);S.stat.renos++;cprog('reno');news('✨ The work at '+h.addr+' is finished. Tap it on the city to unveil it.');findRoll(h)}}

/* ================= selling & renting ================= */
const agentFee=p=>r500(p*feeRate());
function listForSale(h,price,stage){h.state='sale';h.price=r500(price);h.listed=S.wk;h.offers=[];if(stage&&!h.staged){const c=r500(value(h)*.008);if(S.cash<c){toast('Not enough cash to stage.')}else{S.cash-=c;h.spent+=c;h.staged=1}}save()}
function offersTick(h){if(h.state!=='sale')return;const v=trueValue(h),n=gNB(h.nb),ratio=h.price/v,curb=(h.c.garden+h.c.paint)/200;
 const p=clamp(.62*n.dem*S.mkt[h.nb]**.5+(1.05-ratio)*2.2+curb*.25+(h.staged?.12:0)-(S.rate-.05)*3+st('agent')*.06+.06*revLv(h.nb)-satur(h.nb)+(typeof ecoDem==='function'?ecoDem(h.nb):0),0.03,.95),ib=1+infl(h.nb)[2]+offMod(h.nb);
 h.offers=(h.offers||[]).filter(o=>S.wk-o.wk<5);
 buyersVisit(h,p,v,ib);
 if(S.wk>5&&R()<.06){const c=S.rv.filter(x=>!S.acq.some(a=>a.id===x.id)&&rvFits(gRV(x.id),h.nb)&&x.w>h.price*1.5);if(c.length){const x=pick(c),r=gRV(x.id);h.offers.push({id:nid(),who:r.e+' '+r.n,rv:r.id,amt:r500(Math.min(h.price*1.06,v*(.97+R()*.08))),wk:S.wk})}}}
function sell(h,o){const fee=o.nofee?0:agentFee(o.amt),gross=o.amt-fee;S.cash+=gross;led('sales',gross-(h.loan||0));if(h.loan){S.debt-=h.loan;S.cash-=h.loan}
 const profit=o.amt-fee-h.paid-h.spent-(h.held||0);S.profit+=profit;S.flips++;S.stat.sold++;if(profit>S.best)S.best=profit;S.rep+=profit>0?2:-1;
 S.streak=profit>=0?S.streak+1:0;cprog('streak',S.streak);addInf(h.nb,1);if(o.rv){const x=rvState(o.rv);x.buys++;rvPin(x,h.nb)}
 S.owned=S.owned.filter(x=>x!==h);S.log.unshift({addr:h.addr,nb:h.nb,paid:h.paid,spent:h.spent+(h.held||0),sold:o.amt,fee,profit,wk:S.wk,sty:h.sty});S.log=S.log.slice(0,40);
 news((profit>=0?'🎉 Sold ':'😬 Sold ')+h.addr+' for '+money(o.amt)+'. '+(profit>=0?'Profit ':'Loss ')+money(Math.abs(profit))+'.');sfx(profit>=0?'cash':'thud');
 queue({k:'sold',addr:h.addr,amt:o.amt,profit,who:o.who,h:JSON.parse(JSON.stringify(h))});cprog('sell',profit);if(profit>0)rvTaunt();save()}
const rentFor=h=>Math.round(trueValue(h)*.0052/4.33*(.8+cond(h)*.3)*rentMul());
function rentOut(h){h.state='rent';h.rent=rentFor(h);h.rented=S.wk;S.stat.rented++;addInf(h.nb,1);news('🏡 Tenants moved into '+h.addr+'. Rent '+money(h.rent)+' a week.');sfx('tick');save()}
function rentTick(h){if(h.state!=='rent')return;S.cash+=h.rent;led('rent',h.rent);h.earned=(h.earned||0)+h.rent;cprog('rentinc',h.rent);
 if(R()<.03){const k=pick(['plumb','elec','roof','paint']),d=ri(5,15);h.c[k]=Math.max(10,h.c[k]-d);const c=r500((taskCost(h,k,0)*.4+200)*(st('mgr')>=2?.5:1));S.cash-=c;led('repairs',-c);h.earned-=c;news('🔧 Repair at '+h.addr+' ('+gC(k).n.toLowerCase()+'): '+money(c)+'.')}
 h.c.paint=Math.max(20,h.c.paint-.15);h.c.garden=Math.max(20,h.c.garden-.15)}
function unlist(h){h.state='own';h.offers=[];save()}

/* ================= week ================= */
function holding(h){return Math.round(trueValue(h)*.00035*holdMul())}
function netWorth(){return S.cash-S.debt+S.owned.reduce((a,h)=>a+trueValue(h)*(h.state==='rent'?1:.95),0)+S.dev.reduce((a,d)=>a+devValue(d)*(d.state==='rent'?1:.95),0)+S.acq.reduce((a,x)=>a+x.val,0)+lmkVal()+(typeof sigVal==='function'?sigVal():0)}
function nextWeek(){S.wk++;
 // market drift: gentle cycles plus noise
 NB.forEach(n=>{const cyc=Math.sin((S.wk+n.lv*9)/26)*.004;S.mkt[n.id]=clamp(S.mkt[n.id]*(1+cyc+(R()-.5)*.012+.0008),.7,1.6)});
 if(R()<.04)S.rate=clamp(S.rate+(R()<(S.rate>.065?.68:.32)?-.005:.005),.035,.1);
 const int=Math.round(S.debt*eRate()/52),wg=salaries();S.cash-=int+wg;led('interest',-int);led('wages',-wg);bankWeek();
 S.owned.forEach(h=>{if(h.state!=='rent'){const c=holding(h);S.cash-=c;led('holding',-c);h.held=(h.held||0)+c+(h.loan?Math.round(h.loan*eRate()/52):0)}renoTick(h);offersTick(h);rentTick(h);rumourTick(h);protestTick(h)});
 S.dev.forEach(devTick);rivalsTick();plotsTick();
 S.market.forEach(h=>{if(h.auc&&S.wk-h.list>=4){h.gone=1}});S.market=S.market.filter(h=>!h.gone);
 S.cash+=acqIncome();refill();event();levelCheck();conTick();passCheck();trendTick();tipoffTick();dealsTick();ambCheck();aiTick();v23Tick();lmkTick();lgTick();sgTick();msCheck();
 if(S.cash<-20000&&S.wk%4===0)queue({k:'broke'});
 save();}
function news(t){S.news.unshift({t,wk:S.wk});S.news=S.news.slice(0,30)}
function levelCheck(){const w=netWorth();while(S.lv<LV.length-1&&w>=LV[S.lv+1].w&&S.flips>=LV[S.lv+1].f){S.lv++;queue({k:'level',lv:S.lv});sfx('fanfare')}}
const ltv=()=>clamp(.35+(creditScore()-40)*.0045+(S.lv>=2?.05:0),0,.65);
function creditLeft(){if(!creditOK())return 0;return Math.max(0,Math.round((S.owned.reduce((a,h)=>a+trueValue(h),0)+S.dev.reduce((a,d)=>a+devValue(d),0))*ltv()-S.debt))}
function borrow(a){if(!creditOK())return toast('The bank wants a sale on record and a credit score of at least 40 first.');a=r500(Math.min(a,creditLeft()));if(a<=0)return toast('The bank won\'t lend more right now.');S.debt+=a;S.cash+=a;const h=S.owned.find(x=>x.state!=='rent')||S.owned[0]||S.dev[0];if(h)h.loan=(h.loan||0)+a;news('🏦 You borrowed '+money(a)+' against your houses.');save();return a}
function loanPay(a){a=Math.min(a,S.debt,S.cash);if(a<=0)return;S.debt-=a;S.cash-=a;led('loans',-a);S.owned.concat(S.dev).forEach(h=>{if(h.loan){const p=Math.min(h.loan,a);h.loan-=p;a-=p}});save()}
function hireCrew(){const c=CREWC[S.crews];if(!c||S.cash<c)return toast('Not enough cash.');S.cash-=c;S.crews++;news('👷 A new renovation crew joins you. You now have '+S.crews+'.');sfx('fanfare');save()}
const speedCost=()=>[30000,120000,400000][S.speed];
function upSpeed(){const c=speedCost();if(!c||S.cash<c)return toast('Not enough cash.');S.cash-=c;S.speed++;news('⚡ Your crews got power tools. Work is faster.');save()}

/* ================= goals & achievements ================= */
const ACH=[['flip1','First flip','Sell your first house.',()=>S.flips>=1],['flip10','Ten flips','Sell 10 houses.',()=>S.flips>=10],['big','Big win','Make 100k profit on one house.',()=>S.best>=100000],
 ['land','Landlord','Rent out 3 houses at once.',()=>S.owned.filter(h=>h.state==='rent').length>=3],['mil','Millionaire','Reach a net worth of 1M.',()=>netWorth()>=1e6],['ocean','Beach life','Own a house on Ocean Drive.',()=>S.owned.some(h=>h.nb==='ocean')],
 ['crew3','Busy site','Have 3 crews.',()=>S.crews>=3],['auc','Gavel down','Win an auction.',()=>S.stat.auctions>=1],['debt0','Debt free','Pay off all loans with 5+ houses sold.',()=>S.debt<=0&&S.flips>=5],
 ['steal','Snatched it','Buy a house a rival wanted.',()=>S.stat.steal>=1],['rival1','Moving up','Pass a rival on the Rich List.',()=>S.passed.length>=1],['finds5','Treasure hunter','Make 5 lucky finds.',()=>S.stat.finds>=5],
 ['build1','Ground breaker','Finish your first building.',()=>S.stat.built>=1],['con10','Deal maker','Complete 10 contracts.',()=>S.stat.con>=10],['staff6','Dream team','Hire all six staff.',()=>STAFF.every(x=>st(x.k)>0)],
 ['street','Owns the street','Reach top influence in an area.',()=>NB.some(n=>(S.inf[n.id]||0)>=25)],['tower','Skyline','Finish a luxury tower.',()=>!!S.stat.tower],['rick','Shark bait','Pass the richest rival on the Rich List.',()=>S.passed.includes(S.rv[S.rv.length-1].id)],
 ['legend','Legend','Reach the top rank.',()=>S.lv>=6],['duel3','Duellist','Win 3 duels against rivals.',()=>(S.stat.duels||0)>=3],['legacy','Legacy','Start over in a new city as a legend.',()=>(S.legacy||0)>=1]];
function achCheck(){ACH.forEach(a=>{if(!S.ach[a[0]]&&a[3]()){S.ach[a[0]]=S.wk;toast('🏆 '+a[1]+': '+a[2])}})}
let QUEUE=[];function queue(x){QUEUE.push(x)}
