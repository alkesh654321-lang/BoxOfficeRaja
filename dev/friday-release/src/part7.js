
/* ================= V4: OTT, DISTRIBUTION, EMPIRE ================= */
const PLAT=['Chitra+','StreamRaja','Binge Bazaar','CinePlay','Jhakaas TV'];
function ottBids(f){const r=prng(hsh(f.id)),n=2+Math.floor(r()*2),ps=[...PLAT].sort(()=>r()-.5).slice(0,n);return ps.map(p=>({n:p,amt:f.ottPend*(.62+r()*.3),out:0}))}
function shOtt(s){const f=S.films.find(x=>x.id===s.id);if(!s.bids)s.bids=ottBids(f);const live=s.bids.filter(b=>!b.out),best=[...s.bids].sort((a,b)=>b.amt-a.amt)[0];
 if(s.done&&s.done.own)return `<h2>On Raja Play</h2><div class="note g">${esc(f.title)} streams on your own app. About ${Math.round(s.done.subs)} lakh new subscribers expected over the coming months.</div><button class="btn" data-a="close">Done</button>`;
 if(s.done)return `<h2>Streaming deal signed</h2><div class="mq"><div class="mqi"><small style="color:var(--mu)">${esc(s.done.n)} buys ${esc(f.title)}</small><div class="big">${cr(s.done.amt)}</div></div></div><button class="btn" data-a="close">Done</button>`;
 return `<small class="sub">OTT bidding war</small><h2>Streaming platforms want ${esc(f.title)}</h2><p class="sub">Round ${(s.round||0)+1} of 3. Ask for more and platforms may raise their bids, or walk away.</p>
 <div class="ppl">${s.bids.map(b=>`<div class="pp ${b===best&&!b.out?'on':''} ${b.out?'lock':''}" style="grid-template-columns:1fr auto"><div><b>${esc(b.n)}</b><small>${b.out?'walked away':b===best?'highest bid':'bidding'}</small></div><div class="fee">${cr(b.amt)}</div></div>`).join('')}</div>
 ${s.msg?`<div class="note">${esc(s.msg)}</div>`:''}
 ${empL('ott')?`<button class="btn rn" data-a="ottown">Stream it on Raja Play instead</button>`:''}<div class="btns">${(s.round||0)<3&&live.length?`<button class="btn alt" data-a="ottmore">Ask for more</button>`:''}<button class="btn" data-a="ottok">Accept ${cr(live.length?Math.max(...live.map(b=>b.amt)):f.ottPend*.4)}</button></div>`}
function ottMore(s){s.round=(s.round||0)+1;let raised=0;s.bids.forEach(b=>{if(b.out)return;if(R()<.58){b.amt*=1+rnd(.06,.2);raised++}else b.out=1});s.msg=raised?raised+' platform'+(raised>1?'s':'')+' raised the bid.':'Every platform walked away! A small app offers '+cr(S.films.find(x=>x.id===s.id).ottPend*.4)+'.'}
function ottAccept(s){const f=S.films.find(x=>x.id===s.id);if(!f||!f.ottPend)return;if(!s.bids)s.bids=ottBids(f);const live=s.bids.filter(b=>!b.out),b=live.length?live.sort((a,b)=>b.amt-a.amt)[0]:{n:'a small app',amt:f.ottPend*.4};
 S.cash+=b.amt;led('rights',b.amt);sfx('cash');f.ott=b.amt;f.ottBy=b.n;f.rights+=b.amt-f.ottPend;f.ottPend=0;s.done=b;news(b.n+' buys the streaming rights of '+f.title+' for '+cr(b.amt)+'.');save()}
// distributor minimum guarantee offered at release
function mgOffer(f){if(f.dto||f.excl||f.dist||f.mgOff!=null)return f.mgOff||0;const exp=f.open/(1-clamp(.2+f.crit*.058,.2,.8));f.mgOff=exp*.45*rnd(.72,.95)*(f.Mt?1:1);return f.mgOff}
function mgTake(f){if(f.dist||f.dto)return;const r=S.runs.find(x=>x.id===f.id);const got=(r?f.weeks.slice(0,r.i):[]).reduce((a,b)=>a+b,0)*.45;const pay=Math.max(0,f.mgOff-got);S.cash+=pay;led('bo',pay);f.dist=2;f.mg=f.mgOff;news('A distributor pays '+cr(f.mgOff)+' for the ticket sales of '+f.title+'.');save()}

/* ================= EMPIRE ================= */
const EMP=[
 {id:'school',n:'Film school',d:'Trains 1 talented newcomer per level every year. They join your studio as discoveries.',yr:1995,base:.8},
 {id:'cin',n:'Raja Cinemas',d:'Your own multiplex chain. Earns from every ticket sold, plus 2% extra per level on your own films.',yr:1997,base:3},
 {id:'tv',n:'TV channel',d:'Your own channel. Earns ad money from its ratings. Premiere films on it to push ratings up. Higher levels reach more homes.',yr:2000,base:6},
 {id:'park',n:'Film city theme park',d:'Tourists pay to see your film sets. Yearly income and fame.',yr:2005,base:20},
 {id:'ott',n:'Your own streaming app',d:'Subscribers grow with every hit you make. Big yearly income.',yr:2016,base:90}];
const empL=id=>(S.emp||{})[id]||0;
const empCost=e=>e.base*era()*Math.pow(2.2,empL(e.id))*(1+S.office*.5);
/* (older version removed) */
function buyEmp(id){const e=EMP.find(x=>x.id===id);if(S.yr<e.yr)return toast('Available from '+e.yr+'.');if(empL(id)>=10)return;const c=empCost(e);if(S.cash<c)return toast('You need '+cr(c)+'.');S.cash-=c;led('invE',-c);S.emp=S.emp||{};S.emp[id]=empL(id)+1;S.empPaid=(S.empPaid||0)+c;news(e.n+' upgraded to level '+S.emp[id]+'.');save();render()}
/* (older version removed) */
/* (older version removed) */
/* (older version removed) */
