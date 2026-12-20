/* ================= v2: land & construction ================= */
const BT=[
 {id:'home',n:'Family home',ic:'🏡',lv:2,far:.32,vm:1.03,cr:.5,wk:30,yld:.045,d:'A brand-new house. Quick and safe.'},
 {id:'villa',n:'Luxury villa',ic:'🌴',lv:3,far:.24,vm:1.48,cr:.82,wk:50,yld:.04,d:'Glass walls and a pool. Shines in rich areas.'},
 {id:'apt',n:'Apartment block',ic:'🏢',lv:3,far:1.3,vm:.93,cr:.6,wk:85,yld:.058,d:'Lots of homes in one building. Sell it, or rent every flat.'},
 {id:'mall',n:'Shopping centre',ic:'🛍️',lv:4,far:.9,vm:.89,cr:.58,wk:100,yld:.068,d:'Shops pay steady rent every week.'},
 {id:'hotel',n:'Boutique hotel',ic:'🏨',lv:4,far:1.4,vm:.87,cr:.62,wk:104,yld:.078,sea:1,d:'Big money in summer, less in winter.'},
 {id:'office',n:'Office tower',ic:'🏙️',lv:5,far:3,vm:.93,cr:.62,wk:150,yld:.062,d:'Companies sign long leases. Serious money.'},
 {id:'tower',n:'Luxury tower',ic:'🌆',lv:5,far:4,vm:1.18,cr:.74,wk:180,yld:.05,d:'The tallest thing in town, with your star on top.'}];
const gBT=id=>BT.find(b=>b.id===id);
const LOT={rust:[6,16],maple:[7,18],old:[5,14],lake:[8,22],hill:[12,36],ocean:[10,28]};
const lotTxt=l=>cu().m?Math.round(l*.0929).toLocaleString('en-US')+' m² of land':l.toLocaleString('en-US')+' sq ft of land';
function genPlot(nbId){const n=gNB(nbId),L=LOT[nbId],lot=ri(L[0],L[1])*1000;
 return {id:nid(),nb:nbId,lot,addr:addr(),seed:ri(1,9999),list:S.wk,seller:pick(FIRST)+' '+pick(LAST),ask:r500(lot*n.ppsf*S.mkt[nbId]*.11*(.85+R()*.3))}}
function plotsTick(){if(S.lv<2)return;S.plots=S.plots.filter(p=>S.wk-p.list<14);const want=S.lv>=4?3:2;while(S.plots.length<want){const ns=unlockedNB();S.plots.push(genPlot(pick(ns.slice(Math.max(0,ns.length-4))).id))}}
const constrLTV=()=>S.lv>=3?.65:.55;
function buyPlot(p,useLoan){const cl=closing(p.ask),loan=useLoan?Math.min(Math.round(p.ask*ltv()),Math.max(0,p.ask+cl-S.cash+5000)):0;
 if(S.cash+loan<p.ask+cl){toast('Not enough cash.');return null}
 S.cash+=loan-p.ask-cl;S.debt+=loan;const d={id:p.id,nb:p.nb,lot:p.lot,addr:p.addr,seed:p.seed,land:p.ask,m0:S.mkt[p.nb],spent:cl,loan,held:0,state:'plot',bought:S.wk};
 S.plots=S.plots.filter(x=>x!==p);S.dev.push(d);devOffer(d);news('📐 You bought a plot of land at '+p.addr+' for '+money(p.ask)+'.');sfx('cash');save();return d}
const bArea=(d,t)=>Math.round(d.lot*gBT(t).far);
const qlMul=(nb,ql)=>ql?1.05+.25*gNB(nb).lux:1;
const busyMul=()=>1+.08*S.dev.filter(q=>q.state==='build').length;
function bCost(d,t,ql){return r500(bArea(d,t)*gNB(d.nb).ppsf*gBT(t).cr*(ql?1.45:1)*costMul()*busyMul())}
function bValue(d,t,ql,ab){t=t||d.t;ql=ql===undefined?d.ql:ql;ab=ab===undefined?(d.ab||0):ab;return bArea(d,t)*gNB(d.nb).ppsf*S.mkt[d.nb]*gBT(t).vm*qlMul(d.nb,ql)*(1+ab)*supMul(d.nb)}
const landVal=d=>d.land*S.mkt[d.nb]/d.m0;
function devValue(d){if(d.state==='plot')return landVal(d);if(d.state==='build')return landVal(d)+d.paid*.85;return bValue(d)}
const bWeeks=t=>Math.max(2,Math.round(gBT(t).wk*(1-S.speed*.15)));
function devInc(d,t,ql){const T=gBT(t||d.t);let v=bValue(d,t,ql)*T.yld/52*rentMul();if(T.sea&&!t)v*=1+.45*Math.sin(2*Math.PI*(S.wk%52)/52);return Math.round(v)}
function startBuild(d,t,ql){const T=gBT(t);if(S.lv<T.lv){toast('Reach '+LV[T.lv].n+' first.');return}if(crewsBusy()>=S.crews){toast('All your crews are busy. Hire another crew in Company.');return}
 const cost=bCost(d,t,ql),dep=r500(cost*.2);if(S.cash<dep){toast('You need '+money(dep,false)+' for the deposit.');return}
 S.cash-=dep;Object.assign(d,{t,ql,cost,paid:dep,state:'build',wk:bWeeks(t),prog:0,pause:0});d.spent+=dep;delete d.off;S.stat.builds++;cprog('build');
 news('🏗️ Work started on your '+T.n.toLowerCase()+' at '+d.addr+'.');sfx('tick');save()}
function buildTick(d){if(d.state!=='build')return;const left=Math.max(1,d.wk-d.prog),bill=Math.round((d.cost-d.paid)/left),lend=Math.round(bill*constrLTV()),own=bill-lend;
 if(S.cash<own){if(!d.pause)news('⏸️ Work paused at '+d.addr+'. You need '+money(own)+' for this week\'s bill.');d.pause=1;return}
 d.pause=0;S.cash-=own;S.debt+=lend;d.loan+=lend;d.paid+=bill;d.spent+=bill;d.prog++;
 if(d.prog>=d.wk){d.state='done';d.ab=archB();S.stat.built++;if(d.t==='tower')S.stat.tower=1;devOffer(d);addInf(d.nb,3);queue({k:'built',id:d.id});news('🎉 Your '+gBT(d.t).n.toLowerCase()+' at '+d.addr+' is finished!')}}
function devOffer(d){d.off={id:nid(),who:pick(['Harborview Capital','Northgate Pension Fund','Bluestone REIT','Atlas Family Office','Meridian Holdings','Copperleaf Partners']),amt:r500(devValue(d)*(.93+R()*.12)*(1+infl(d.nb)[2])*(d.state==='rent'?1.03:1)),wk:S.wk}}
function devTick(d){if(d.state==='build'){buildTick(d);return}
 if(d.state==='rent'){const inc=devInc(d);S.cash+=inc;d.earned=(d.earned||0)+inc;cprog('rentinc',inc)}
 else{const c=Math.round(devValue(d)*.0002*holdMul());S.cash-=c;d.held+=c}
 if(!d.off||S.wk-d.off.wk>=2||R()<.3)devOffer(d)}
function sellDev(d){const o=d.off,fee=r500(o.amt*.02);S.cash+=o.amt-fee-d.loan;S.debt=Math.max(0,S.debt-d.loan);
 const profit=o.amt-fee-d.land-d.spent-d.held+(d.earned||0),nm=d.t&&d.state!=='plot'?gBT(d.t).n:'Land';S.profit+=profit;S.flips++;S.stat.sold++;if(profit>S.best)S.best=profit;S.streak=profit>=0?S.streak+1:0;cprog('streak',S.streak);
 S.dev=S.dev.filter(x=>x!==d);S.log.unshift({addr:d.addr+' ('+nm.toLowerCase()+')',nb:d.nb,paid:d.land,spent:d.spent,sold:o.amt,fee,profit,wk:S.wk,dev:1});S.log=S.log.slice(0,40);
 news((profit>=0?'🎉 ':'😬 ')+o.who+' bought your '+nm.toLowerCase()+' at '+d.addr+' for '+money(o.amt)+'.');sfx(profit>=0?'cash':'thud');if(d.state!=='plot')addInf(d.nb,1);
 queue({k:'sold',addr:d.addr,amt:o.amt,profit,who:o.who,dev:JSON.parse(JSON.stringify(d))});cprog('sell',profit);if(profit>0)rvTaunt();save()}

/* ================= building art ================= */
function drawB(t,cx,G,k,wip,rnd){const P=wip?{w:'#B9B6AF',w2:'#A5A29B',g:'#8F949A',r:'#9A968E',a:'#C9C5BC'}:null,c=(x,y)=>wip?y:x;let s='';const R2=v=>v*k;
 if(t==='home'){const w=R2(118),h=R2(72),x=cx-w/2,y=G-h;s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c('#F1ECE2',P&&P.w)}"/><path d="M${x-R2(8)} ${y} L${cx} ${y-R2(34)} L${x+w+R2(8)} ${y}Z" fill="${c('#3E4A52',P&&P.r)}"/>`;
  for(let f=0;f<2;f++)for(let i=0;i<3;i++)if(!(f===1&&i===1))s+=`<rect x="${x+R2(14)+i*R2(36)}" y="${y+R2(10)+f*R2(34)}" width="${R2(20)}" height="${R2(20)}" fill="${c('#9FC6DB',P&&P.g)}" stroke="#fff" stroke-width="${R2(2)}"/>`;
  s+=`<rect x="${cx-R2(10)}" y="${G-R2(30)}" width="${R2(20)}" height="${R2(30)}" fill="${c('#2E7D4F',P&&P.w2)}"/>`}
 else if(t==='villa'){const w=R2(200),x=cx-w/2;s+=`<rect x="${x}" y="${G-R2(46)}" width="${w}" height="${R2(46)}" fill="${c('#FBFAF6',P&&P.w)}"/><rect x="${x+R2(60)}" y="${G-R2(84)}" width="${R2(110)}" height="${R2(40)}" fill="${c('#FBFAF6',P&&P.w)}"/>`+
  `<rect x="${x-R2(6)}" y="${G-R2(50)}" width="${w+R2(12)}" height="${R2(5)}" fill="${c('#3A3F44',P&&P.r)}"/><rect x="${x+R2(54)}" y="${G-R2(88)}" width="${R2(122)}" height="${R2(5)}" fill="${c('#3A3F44',P&&P.r)}"/>`+
  `<rect x="${x+R2(12)}" y="${G-R2(40)}" width="${R2(70)}" height="${R2(34)}" fill="${c('#2E4756',P&&P.g)}"/><rect x="${x+R2(100)}" y="${G-R2(40)}" width="${R2(88)}" height="${R2(34)}" fill="${c('#2E4756',P&&P.g)}"/><rect x="${x+R2(70)}" y="${G-R2(78)}" width="${R2(90)}" height="${R2(28)}" fill="${c('#2E4756',P&&P.g)}"/>`+
  (wip?'':`<path d="M${x+R2(16)} ${G-R2(8)} l${R2(20)} -${R2(28)} M${x+R2(104)} ${G-R2(8)} l${R2(22)} -${R2(28)}" stroke="#ffffff55" stroke-width="${R2(4)}"/><rect x="${x+R2(20)}" y="${G+R2(4)}" width="${R2(120)}" height="${R2(12)}" rx="${R2(6)}" fill="#5EC3E0" stroke="#fff" stroke-width="${R2(2)}"/><rect x="${x+w-R2(10)}" y="${G-R2(70)}" width="${R2(5)}" height="${R2(70)}" fill="#7A5A3A"/><path d="M${x+w-R2(8)} ${G-R2(70)} q-${R2(22)} ${R2(2)} -${R2(28)} ${R2(14)} M${x+w-R2(8)} ${G-R2(70)} q${R2(22)} ${R2(2)} ${R2(28)} ${R2(14)} M${x+w-R2(8)} ${G-R2(70)} q-${R2(8)} -${R2(14)} -${R2(24)} -${R2(10)} M${x+w-R2(8)} ${G-R2(70)} q${R2(10)} -${R2(14)} ${R2(24)} -${R2(8)}" stroke="#3E8A4C" stroke-width="${R2(6)}" fill="none" stroke-linecap="round"/>`)}
 else if(t==='apt'){const w=R2(128),h=R2(124),x=cx-w/2,y=G-h,fl=6;s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c('#B9654A',P&&P.w)}"/><rect x="${x-R2(4)}" y="${y-R2(6)}" width="${w+R2(8)}" height="${R2(6)}" fill="${c('#5B3226',P&&P.r)}"/>`;
  for(let f=0;f<fl;f++)for(let i=0;i<4;i++){const wx=x+R2(10)+i*R2(29),wy=y+R2(8)+f*R2(19);s+=`<rect x="${wx}" y="${wy}" width="${R2(20)}" height="${R2(12)}" fill="${c(rnd()<.3?'#FCE7A8':'#A9CBDD',P&&P.g)}"/>`;if(i%2===0&&f<fl-1)s+=`<rect x="${wx-R2(3)}" y="${wy+R2(12)}" width="${R2(26)}" height="${R2(3)}" fill="${c('#F3EEE6',P&&P.a)}"/>`}
  s+=`<rect x="${cx-R2(12)}" y="${G-R2(18)}" width="${R2(24)}" height="${R2(18)}" fill="${c('#3A2A22',P&&P.r)}"/>`}
 else if(t==='mall'){const w=R2(236),h=R2(58),x=cx-w/2,y=G-h;s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c('#ECE6D8',P&&P.w)}"/><rect x="${cx-R2(40)}" y="${y-R2(14)}" width="${R2(80)}" height="${h+R2(14)}" fill="${c('#8DB9CF',P&&P.g)}"/>`+
  `<rect x="${x}" y="${y}" width="${w}" height="${R2(6)}" fill="${c('#C7443A',P&&P.r)}"/>`+(wip?'':`<rect x="${cx-R2(34)}" y="${y-R2(28)}" width="${R2(68)}" height="${R2(16)}" rx="${R2(3)}" fill="#C7443A"/><text x="${cx}" y="${y-R2(16)}" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="${R2(12)}" fill="#fff">SHOPS</text>`);
  for(let i=0;i<3;i++){s+=`<rect x="${x+R2(10)+i*R2(26)}" y="${G-R2(36)}" width="${R2(20)}" height="${R2(28)}" fill="${c(['#F2B705','#5BA36B','#E07A9A'][i],P&&P.a)}"/>`;s+=`<rect x="${x+w-R2(30)-i*R2(26)}" y="${G-R2(36)}" width="${R2(20)}" height="${R2(28)}" fill="${c(['#6FA8DC','#F2B705','#9A7BC9'][i],P&&P.a)}"/>`}}
 else if(t==='hotel'){const w=R2(118),h=R2(146),x=cx-w/2,y=G-h,fl=8;s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c('#EEDFBE',P&&P.w)}"/><rect x="${x-R2(5)}" y="${y-R2(7)}" width="${w+R2(10)}" height="${R2(7)}" fill="${c('#6E4B2E',P&&P.r)}"/>`;
  for(let f=0;f<fl;f++)for(let i=0;i<4;i++)s+=`<rect x="${x+R2(10)+i*R2(26)}" y="${y+R2(8)+f*R2(16)}" width="${R2(16)}" height="${R2(10)}" fill="${c(rnd()<.35?'#FCE7A8':'#9DBFCF',P&&P.g)}"/>`;
  s+=`<path d="M${x+R2(20)} ${G-R2(16)} h${w-R2(40)} l-${R2(6)} -${R2(8)} h-${w-R2(52)}Z" fill="${c('#C7443A',P&&P.r)}"/>`+(wip?'':`<rect x="${x+w+R2(2)}" y="${y+R2(14)}" width="${R2(16)}" height="${R2(70)}" fill="#C7443A"/>`+'HOTEL'.split('').map((l,i)=>`<text x="${x+w+R2(10)}" y="${y+R2(28)+i*R2(13)}" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="${R2(11)}" fill="#FFE59A">${l}</text>`).join(''))}
 else if(t==='office'){const w=R2(92),h=R2(148),x=cx-w/2,y=G-h;s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c('#4F7FA6',P&&P.w)}"/>`;
  for(let i=1;i<6;i++)s+=`<line x1="${x+i*w/6}" x2="${x+i*w/6}" y1="${y}" y2="${G}" stroke="${c('#9CC2DE',P&&P.a)}" stroke-width="${R2(1.2)}"/>`;for(let f=1;f<15;f++)s+=`<line x1="${x}" x2="${x+w}" y1="${y+f*h/15}" y2="${y+f*h/15}" stroke="${c('#2F5D82',P&&P.a)}" stroke-width="${R2(1.2)}"/>`;
  s+=`<path d="M${x} ${y} L${x+w*.45} ${y} L${x} ${y+h*.4}Z" fill="#ffffff" opacity="${wip?0:.12}"/><rect x="${cx-R2(2)}" y="${y-R2(22)}" width="${R2(4)}" height="${R2(22)}" fill="${c('#33454F',P&&P.r)}"/>`}
 else if(t==='tower'){const w=R2(66),h=R2(136),x=cx-w/2,y=G-h;s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c('#2F8C8A',P&&P.w)}"/><path d="M${x} ${y} L${cx} ${y-R2(30)} L${x+w} ${y}Z" fill="${c('#D8B24A',P&&P.r)}"/>`;
  for(let f=1;f<20;f++)s+=`<line x1="${x}" x2="${x+w}" y1="${y+f*h/20}" y2="${y+f*h/20}" stroke="${c('#7CCFC9',P&&P.a)}" stroke-width="${R2(1)}"/>`;
  s+=`<path d="M${x} ${G} L${x} ${y} L${x+w*.35} ${y}Z" fill="#fff" opacity="${wip?0:.13}"/>`+(wip?'':`<text x="${cx}" y="${y-R2(8)}" text-anchor="middle" font-size="${R2(12)}" fill="#FFF3C9">★</text>`)}
 return s}
const BH={home:110,villa:90,apt:132,mall:90,hotel:154,office:172,tower:168};
function bldSVG(d,o){o=o||{};const W=320,H=200,G=H-28,rnd=srand(d.seed||5),t=o.t||d.t,stt=o.state||d.state,id='b'+d.id+(o.k||'');
 let s=`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${t&&stt!=='plot'?gBT(t).n:'Empty plot of land'}"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9FCBE2"/><stop offset="1" stop-color="#EAF5F8"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id})"/>`;
 for(let i=0;i<10;i++){const w=18+rnd()*24,h=18+rnd()*46,x=i*34-8+rnd()*8;s+=`<rect x="${x}" y="${G-h}" width="${w}" height="${h}" fill="#C6D5DB"/>`}
 if(d.nb==='ocean')s+=`<rect y="${G-14}" width="${W}" height="14" fill="#7FB6C9"/>`;else if(d.nb==='hill'||d.nb==='lake')s+=`<path d="M0 ${G-18} L70 ${G-56} L140 ${G-18} L220 ${G-64} L320 ${G-20} L320 ${G} L0 ${G}Z" fill="#AFC4B6"/>`;
 s+=`<rect y="${G}" width="${W}" height="${H-G}" fill="#86B567"/><rect y="${G}" width="${W}" height="3" fill="#6E9A54"/>`;
 if(!t||stt==='plot'){s+=`<path d="M36 ${G+5} L284 ${G+5} L296 ${G+24} L24 ${G+24}Z" fill="#BE9F6E"/>`;for(let i=0;i<14;i++){const x=40+rnd()*240,y=G+8+rnd()*14;s+=`<path d="M${x} ${y} l-3 -6 M${x} ${y} l0 -8 M${x} ${y} l3 -5" stroke="#6E8A44" stroke-width="1.3"/>`}
  [[40,G+6],[280,G+6]].forEach(([x,y])=>s+=`<rect x="${x-2}" y="${y-18}" width="4" height="20" fill="#E8D9B0"/><rect x="${x-2}" y="${y-18}" width="4" height="4" fill="#E05A2B"/>`);s+=`<path d="M40 ${G-8} L280 ${G-8}" stroke="#F2B705" stroke-width="2" stroke-dasharray="8 5"/>`;
  s+=`<rect x="200" y="${G-62}" width="5" height="64" fill="#7A5A3A"/><rect x="236" y="${G-62}" width="5" height="64" fill="#7A5A3A"/><rect x="186" y="${G-92}" width="70" height="40" rx="3" fill="#fff" stroke="#2E7D4F" stroke-width="3"/><text x="221" y="${G-76}" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="11" fill="#2E7D4F">${o.mine?'BUILD':'LAND'}</text><text x="221" y="${G-62}" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="11" fill="#2E7D4F">${o.mine?'HERE':'FOR SALE'}</text>`;
  return s+'</svg>'}
 const f=stt==='build'?clamp((d.prog+.35)/d.wk,0,1):1,bh=BH[t];
 if(f<1){s+=`<clipPath id="${id}c"><rect x="0" y="${G-bh*f}" width="${W}" height="${bh*f+2}"/></clipPath><g clip-path="url(#${id}c)">${drawB(t,150,G,1,1,rnd)}</g>`;
  const top=G-bh*f;for(let y=G-10;y>top;y-=14)s+=`<line x1="60" x2="240" y1="${y}" y2="${y}" stroke="#7B6A52" stroke-width="1"/>`;
  const mh=Math.max(bh+20,110);s+=`<rect x="262" y="${G-mh}" width="7" height="${mh}" fill="#F2B705"/><path d="M262 ${G-mh} l3.5 -10 l3.5 10" fill="#F2B705"/><rect x="150" y="${G-mh+4}" width="150" height="6" fill="#F2B705"/><rect x="290" y="${G-mh+10}" width="12" height="12" fill="#5B5F63"/><line x1="190" x2="190" y1="${G-mh+10}" y2="${top-6}" stroke="#333" stroke-width="1.2"/><rect x="182" y="${top-8}" width="16" height="6" fill="#7B6A52"/>`;
  s+=`<rect x="40" y="${G-12}" width="26" height="12" rx="2" fill="#F2B705"/><circle cx="46" cy="${G+1}" r="3" fill="#333"/><circle cx="60" cy="${G+1}" r="3" fill="#333"/>`}
 else{s+=drawB(t,160,G,1,0,rnd);s+=`<rect x="20" y="${G}" width="280" height="4" fill="#D8D2C6"/>`;if(t!=='villa'){s+=`<circle cx="34" cy="${G-16}" r="14" fill="#4F9A5A"/><rect x="32" y="${G-6}" width="4" height="8" fill="#6B4E36"/><circle cx="290" cy="${G-18}" r="16" fill="#4F9A5A"/><rect x="288" y="${G-6}" width="4" height="8" fill="#6B4E36"/>`}
  if(stt==='rent')s+=`<rect x="250" y="${G-30}" width="44" height="18" rx="3" fill="#fff" stroke="#2E7D4F" stroke-width="2"/><text x="272" y="${G-17}" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="10" fill="#2E7D4F">OPEN</text>`}
 return s+'</svg>'}
