/* =====================================================================
   v2.6 BUYERS WITH MINDS OF THEIR OWN
   Each buyer is a person: a persona with tastes, a budget, a hidden
   limit, patience, and feelings about your house. They view, react,
   offer, haggle, write letters and fight in bidding wars.
   ===================================================================== */
const BP={
 fam:{ic:'👨‍👩‍👧',n:'Young family',w:{kitchen:3,garden:3,bath:2,floors:1,roof:1,paint:1,plumb:1,elec:1,found:1},st:['farm','classic'],nbs:['rust','maple','old','lake'],pf:.98,base:3,pat:2,beds:3,story:{haunt:-25,star:5,bones:5},
  love:['"The kids already picked their rooms."','"Imagine birthday parties in that garden!"'],meh:['"It\'s lovely, but money is tight with three kids."']},
 pro:{ic:'💼',n:'Young professional',w:{kitchen:3,floors:2,bath:2,paint:2,elec:2},st:['modern'],nbs:['old','lake','maple'],pf:1,base:2.5,pat:2,
  love:['"That kitchen is perfect for dinner parties."','"Ten minutes to work and it looks this good? Sold."'],meh:['"Nice, but I\'ve seen sleeker places."']},
 ret:{ic:'👵',n:'Retired couple',w:{garden:3,bath:2,roof:2,found:2,paint:1,plumb:1},st:['classic','coastal'],nbs:['maple','lake','old','ocean'],pf:1,base:2,pat:3,ret:1,
  love:['"We could grow tomatoes out there."','"Everything works. No more fixing things at our age."'],meh:['"Too many stairs for my knees."']},
 inv:{ic:'📈',n:'Investor',w:{roof:2,plumb:2,elec:2,found:2,kitchen:1,bath:1},st:[],nbs:null,pf:.93,base:1.6,pat:1,inv:1,
  love:['"Solid bones, good rent. I\'ll take it."'],meh:['"The numbers are a bit thin for me."']},
 art:{ic:'🎨',n:'Artist',w:{floors:2,paint:2,garden:2,kitchen:1},st:['classic','farm'],nbs:['rust','old'],pf:.97,base:1.3,pat:2,char:1,story:{haunt:22,capsule:15,star:15,icon:20,bunker:10,hoard:8},
  love:['"This house has a soul. I can feel it."','"The light in here! I could paint all day."'],meh:['"A bit too... beige for me."']},
 lux:{ic:'💎',n:'Luxury buyer',w:{kitchen:3,bath:3,floors:2,garden:2,paint:1,roof:1},st:['modern','coastal'],nbs:['lake','hill','ocean'],pf:1.08,base:1.2,pat:3,lux:1,
  love:['"Finally, someone who understands marble."','"Have my lawyer call yours."'],meh:['"Darling, the finishes are a little... ordinary."']},
 celeb:{ic:'🎬',n:'Celebrity',w:{kitchen:2,bath:3,garden:3,floors:2,paint:1},st:['modern','coastal'],nbs:['hill','ocean'],pf:1.15,base:.35,pat:3,lux:1.2,big:1,
  love:['"My people will love it. Privacy is everything."','"I\'m buying it before my co-star sees it."'],meh:['"It\'s cute, but where do the paparazzi not see me?"']}};
const DIS_TXT={kitchen:'the tired kitchen',bath:'the old bathrooms',floors:'the worn floors',paint:'the peeling paint',garden:'the messy garden',roof:'the leaky roof',plumb:'the old plumbing',elec:'the old wiring',found:'the cracked foundations'};
const LIKE_TXT={kitchen:'the kitchen',bath:'the bathrooms',floors:'the floors',paint:'the fresh paint',garden:'the garden',roof:'the new roof',plumb:'the plumbing',elec:'the wiring',found:'the solid foundations'};
function bpWeights(nb){const n=gNB(nb);return Object.entries(BP).map(([k,p])=>{let w=p.base*(p.nbs&&!p.nbs.includes(nb)?.15:1);if(p.lux)w*=.4+n.lux*.7;if(k==='celeb'&&!['hill','ocean'].includes(nb))w=0;if(k==='fam'||k==='art')w*=1.25-n.lux*.4;return [k,Math.max(0,w)]})}
function pickPersona(nb){const W=bpWeights(nb),t0=W.reduce((a,x)=>a+x[1],0);let t=t0*R();for(const [k,w] of W){t-=w;if(t<=0)return k}return 'fam'}
function topBuyers(nb){const W=bpWeights(nb),t0=W.reduce((a,x)=>a+x[1],0);return W.filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([k,w])=>({k,p:Math.round(w/t0*100)}))}

/* how well a house fits a persona: 0-100, with reasons */
function bFit(h,k){const p=BP[k],sty=gST(h.sty),likes=[],dis=[];let ws=0,cs=0;Object.entries(p.w).forEach(([c,w])=>{ws+=w;cs+=w*h.c[c]});let f=cs/ws*.72;
 Object.entries(p.w).forEach(([c,w])=>{if(h.q[c]===2)f+=p.lux?w*2.2:w*.6;else if(h.q[c]===1)f+=w*.9});
 const top=Object.entries(p.w).sort((a,b)=>b[1]-a[1]);top.forEach(([c,w])=>{if(h.c[c]>=90||h.q[c]>=1){if(likes.length<2)likes.push(LIKE_TXT[c])}else if(h.c[c]<55&&dis.length<1)dis.push(DIS_TXT[c])});
 if(p.beds&&h.beds<p.beds){f-=18;dis.push('only '+h.beds+' bedroom'+(h.beds>1?'s':''))}
 if(p.ret&&sty.st===2){f-=12;dis.push('too many stairs')}
 if(p.big&&h.sq<2600){f-=15;dis.push('too small')}
 if(p.lux&&COMP.filter(c=>h.q[c.k]===2).length<2){f-=14;dis.push('not enough luxury')}
 if(p.char&&['vic','cottage'].includes(h.sty))f+=8;
 const iss=(h.iss||[]).filter(i=>i.known&&!i.fixed).length;if(iss){f-=p.ret?22:12;dis.push('known problems')}
 if(h.dsgD&&p.st.includes(h.dsgD)){f+=8;likes.push('the '+gDSG(h.dsgD).n.toLowerCase()+' style')}if(h.dsgD&&S.trend[h.nb]===h.dsgD)f+=4;
 if(p.nbs&&!p.nbs.includes(h.nb))f-=8;if(h.story&&p.story&&p.story[h.story]){f+=p.story[h.story];(p.story[h.story]>0?likes:dis).push(p.story[h.story]>0?'the story behind it':'the ghost stories')}
 if(h.staged)f+=4;if(h.pool||h.q.garden===2)f+=p.lux?6:2;
 return {f:Math.round(clamp(f,0,100)),likes:likes.slice(0,2),dis:dis.slice(0,2)}}
function bestFit(h){let b=null;topBuyers(h.nb).forEach(t=>{const r=bFit(h,t.k);if(!b||r.f>b.f)b={...r,k:t.k}});return b}

/* a viewing: one real person walks through the house */
function bName(k){return k==='fam'?'The '+pick(LAST)+' family':k==='ret'?pick(['Walter','Joan','Harold','Peggy','Frank','Marge'])+' and '+pick(['Ruth','Ed','Lou','Bea','Gus','Dot','Al','June'])+' '+pick(LAST):k==='celeb'?pick(CELEB):pick(FIRST)+' '+pick(LAST)}
function bView(h,v,ib){const k=pickPersona(h.nb),p=BP[k],ft=bFit(h,k),W=v*ib*(.83+.25*ft.f/100)*p.pf*(h.staged?1.015:1),max=r500(W*(1+R()*.04)),nm=bName(k);
 const line=ft.f>=80?pick(p.love):ft.dis.length?'Not keen on '+ft.dis.join(' and ')+'.':ft.likes.length?'Liked '+ft.likes.join(' and ')+'.':pick(p.meh);
 h.views=(h.views||[]);h.views.unshift({k,n:nm,f:ft.f,t:line,wk:S.wk});h.views=h.views.slice(0,6);
 const chance=h.price<=W*1.04?.05+.4*ft.f/100:.02;if(R()>chance)return;
 let amt=ft.f>=88&&W>=h.price?h.price:r500(Math.min(W*(.94+R()*.05),h.price*(.92+R()*.08)));amt=Math.min(amt,max);
 const o={id:nid(),who:nm,amt,wk:S.wk,b:{k,f:ft.f,likes:ft.likes,dis:ft.dis,max,pat:p.pat,line}};
 if(k==='fam'&&ft.f>=70&&R()<.5)o.b.letter=pick(['"We fell in love with the garden. Our daughter has already picked her room."','"This would be our first real home. We promise to fill it with noise and love."','"Our son took his first steps in your kitchen during the viewing. We\'re sure this is the one."']);
 if(k==='celeb')o.b.vip=1;h.offers.push(o)}
function buyersVisit(h,p,v,ib){const n=(R()<p?1:0)+(R()<p*.6?1:0)+(R()<p*.3?1:0);for(let i=0;i<n;i++)bView(h,v,ib)}

/* negotiation */
function counter(h,o,pct){const b=o.b;if(!b)return;const target=pct==='ask'?h.price:r500(o.amt*(1+pct));
 if(target<=b.max){o.amt=target;o.ok=1;o.say=pick(['"Deal. Let\'s do it."','"Okay, you\'ve got yourself a buyer!"','"Fine, fine. We\'ll make it work."']);sfx('cash');return}
 b.pat--;if(b.pat<0||target>b.max*1.08){h.offers=h.offers.filter(x=>x!==o);toast('🚪 '+o.who+' walked away. '+(b.k==='fam'?'"We just can\'t stretch that far."':'"Too rich for me."'));sfx('thud');return}
 o.amt=r500(Math.min(b.max,(o.amt+b.max)/2+(b.max-o.amt)*.3));if(o.amt>=b.max)o.amt=b.max;o.say=o.amt>=b.max?'"'+money(o.amt,false)+' is our absolute limit."':'"We could go to '+money(o.amt,false)+'. Any more is hard."';sfx('tick')}
function bestFinal(h){if(h.bf===S.wk)return;h.bf=S.wk;let drop=0;h.offers.forEach(o=>{if(!o.b)return;if(o.b.max<h.price*.94&&R()<.35){o.gone=1;drop++;return}o.amt=r500(o.amt+(o.b.max-o.amt)*(.5+R()*.5));o.say='"Best and final: '+money(o.amt,false)+'."';o.bf=1});
 h.offers=h.offers.filter(o=>!o.gone);toast('📣 Best and final offers are in'+(drop?'. '+drop+' buyer'+(drop>1?'s':'')+' dropped out.':'!'));sfx('fanfare')}

/* offers view */
function vOffers(h,inv){const O=(h.offers||[]).slice().sort((a,b)=>b.amt-a.amt),bb=O.filter(o=>o.b).length;let s='';if(promOn(h)&&O.length)s+=`<div class="note bad">⚠️ Accepting an offer now breaks your promise (${promLeft(h)} week${promLeft(h)!==1?'s':''} left).</div>`;
 if(O.length){if(bb>=2&&h.bf!==S.wk)s+=`<button class="btn alt" data-a="bfinal" data-v="${h.id}">📣 Ask everyone for their best and final offer</button>`;
  s+=O.map(o=>{const p=o.amt-agentFee(o.amt)-inv,b=o.b,P=b&&BP[b.k];
   return `<div class="bo ${o.ok?'ok':''}">${b?`<div class="row"><span class="bav">${P.ic}</span><div style="flex:1"><b>${esc(o.who)}</b><small class="sub">${P.n}</small></div><div class="fit" style="--f:${b.f}"><b>${b.f}%</b><small>fit</small></div></div>
    ${b.likes.length?`<small class="lk">💚 Loves ${esc(b.likes.join(' and '))}</small>`:''}${b.dis.length?`<small class="dk">🤔 Not keen on ${esc(b.dis.join(' and '))}</small>`:''}${b.letter?`<div class="letter">✉️ ${esc(b.letter)}</div>`:''}${o.say?`<div class="say">${esc(o.say)}</div>`:''}`
    :`<div class="row"><span class="bav">${o.rv?gRV(o.rv).e:'⭐'}</span><div style="flex:1"><b>${esc(o.who)}</b>${o.rv?` <span class="tag rv" style="--c:${gRV(o.rv).col}">rival</span>`:''}</div></div>`}
    <div class="row" style="margin-top:6px"><div style="flex:1"><div class="price">${money(o.amt,false)}</div><small class="sub">Profit after fees ${p>=0?'+':''}${money(p)}</small></div></div>
    <div class="btns"><button class="btn go" data-a="accept" data-v="${o.id}">Accept</button>${!o.ok?`<button class="btn alt" data-a="ctropen" data-v="${o.id}">Counter</button>`:''}<button class="btn alt" data-a="decline" data-v="${o.id}">Decline</button></div>
    ${UI.ctr===o.id?`<div class="ctr"><small class="sub">Ask for more:</small><div class="btns"><button class="btn sm alt" data-a="ctr" data-v="${o.id}:0.03">+3%</button><button class="btn sm alt" data-a="ctr" data-v="${o.id}:0.06">+6%</button><button class="btn sm alt" data-a="ctr" data-v="${o.id}:ask">Full price</button></div></div>`:''}</div>`}).join('')}
 else s+='<div class="note">No offers yet. Buyers come to viewings every week. A lower price brings more of them.</div><button class="btn" data-a="next">Next week ▸</button>';
 if((h.views||[]).length)s+=`<div class="views"><b>👀 Recent viewings</b>${h.views.slice(0,4).map(v=>`<div class="vw"><span>${BP[v.k].ic}</span><small><b>${BP[v.k].n}</b> · ${v.f}% fit<br>${esc(v.t)}</small></div>`).join('')}</div>`;
 return s}
function vWhoBuys(nb){return `<div class="card"><h3>🏡 Who buys in ${gNB(nb).n}</h3>${topBuyers(nb).map(t=>{const p=BP[t.k];return `<div class="vw"><span>${p.ic}</span><small><b>${p.n}</b> · about ${t.p}% of buyers<br>Love ${Object.entries(p.w).sort((a,b)=>b[1]-a[1]).slice(0,2).map(x=>LIKE_TXT[x[0]]).join(' and ')}${p.st.length?' · like '+p.st.map(k=>gDSG(k).n.toLowerCase()).join(' or '):''}${p.beds?' · need '+p.beds+'+ bedrooms':''}${p.lux?' · want luxury':''}${p.ret?' · prefer one storey':''}</small></div>`}).join('')}<p class="sub">Renovate for the people who actually buy here and they'll pay more.</p></div>`}

/* ---------- makeover score ---------- */
function mkScore(h,c,q){const sty=c||h.c,ql=q||h.q;let s=COMP.reduce((a,x)=>a+x.w*sty[x.k],0)*.72;s+=COMP.reduce((a,x)=>a+x.w*(ql[x.k]===2?22:ql[x.k]===1?12:0),0);
 if(!c&&h.dsgD)s+=S.trend[h.nb]===h.dsgD?6:3;if(!c)s-=(h.iss||[]).filter(i=>!i.fixed).length*6;return Math.round(clamp(s,0,100))}
const STARS=[[90,5,'Architectural masterpiece'],[78,4,'Premium transformation'],[64,3,'Beautiful renovation'],[48,2,'Good makeover'],[0,1,'Basic refresh']];
const starOf=sc=>STARS.find(x=>sc>=x[0]);
function vScore(h){const b=mkScore(h,h.before.c,h.before.q),a=mkScore(h),st=starOf(a),bf=bestFit(h);
 if(!h.mks){h.mks=a;h.mkb=b;if(st[1]===5){S.stat.master=(S.stat.master||0)+1;addInf(h.nb,2)}}
 return `<div class="card center mks"><div class="row" style="justify-content:center;gap:18px"><div><small class="sub">Before</small><div class="sc neg">${b}</div></div><div style="font-size:22px">➜</div><div><small class="sub">After</small><div class="sc pos" data-to="${a}">${a}</div></div></div><div class="stars">${'★'.repeat(st[1])}<span>${'★'.repeat(5-st[1])}</span></div><b>${st[2]}${st[1]===5?'!':''}</b>${bf?`<p class="sub">${BP[bf.k].ic} ${BP[bf.k].n} buyers will ${bf.f>=80?'love':bf.f>=60?'like':'think twice about'} it (${bf.f}% fit).</p>`:''}</div>`}

/* ---------- area revival milestones ---------- */
const REV=[[5,'Revival','Buyers flock back. Offers come faster here.'],[12,'The place to be','Everyone wants in. Prices rise and an exclusive house appears.']];
function revLv(nb){const n=(S.rev||{})[nb]||0;return n>=12?2:n>=5?1:0}
function revAdd(nb){S.rev=S.rev||{};const b=revLv(nb);S.rev[nb]=(S.rev[nb]||0)+1;const a=revLv(nb);if(a>b){const m=REV[a-1];bump(nb,1.04);
 if(a===2){const h=genHouse(nb);COMP.forEach(c=>{h.c[c.k]=Math.max(h.c[c.k],ri(30,55))});h.ask=r500(value(h,1)*.85);h.tip=1;h.mot=1;S.market.unshift(h)}
 paper(gNB(nb).n+': '+m[1]+'!','Your renovations have transformed the streets. Neighbours are painting their fences too.',m[2],'✨')}}

/* ---------- clicks ---------- */
function bClick(a,v,s){
 if(a==='ctropen'){UI.ctr=UI.ctr===+v?null:+v;renderSheet();return 1}
 if(a==='ctr'){const [id,pc]=v.split(':'),h=S.owned.find(x=>x.id===s.id),o=h&&h.offers.find(x=>x.id==id);if(o)counter(h,o,pc==='ask'?'ask':+pc);UI.ctr=null;renderSheet();render();save();return 1}
 if(a==='bfinal'){const h=S.owned.find(x=>x.id==v);if(h)bestFinal(h);renderSheet();save();return 1}
 if(a==='accept'){const h=S.owned.find(x=>x.id===s.id),o=h&&h.offers.find(x=>x.id==v);if(o&&o.b&&o.b.letter){const top=Math.max(...h.offers.map(x=>x.amt));if(top>o.amt){S.stat.kind=(S.stat.kind||0)+1;addInf(h.nb,2);news('💌 You chose '+o.who+' over a bigger offer. Word gets around: your name in '+gNB(h.nb).n+' grows.')}}return 0}
 return 0}
ACH.push(['master','Masterpiece','Score 90+ on a makeover.',()=>(S.stat.master||0)>=1],['kind','Big heart','Sell to a family over a bigger offer.',()=>(S.stat.kind||0)>=1],['revive','Revival','Revive an area with 5 renovations.',()=>NB.some(n=>revLv(n.id)>=1)]);

/* ---------- home screen ---------- */
function vEmpire(){const reno=S.owned.filter(h=>h.state==='reno').length+S.dev.filter(d=>d.state==='build').length,sale=S.owned.filter(h=>h.state==='sale').length,offers=S.owned.reduce((a,h)=>a+(h.state==='sale'?(h.offers||[]).length:0),0),props=S.owned.length+S.dev.length+(S.lmk||[]).length;
 return `<button class="emp" data-a="tab" data-v="mine"><span><b>${props}</b>properties</span><span><b>${reno}</b>being built</span><span><b>${sale}</b>for sale${offers?` <i>${offers}</i>`:''}</span><span><b>${money(weeklyIncome())}</b>a week</span></button>`}
function vLive(){const N=S.news.slice(0,3);if(!N.length)return '';return `<button class="card live" data-a="tab" data-v="jr"><div class="row"><b style="flex:1">📰 Live in ${esc(S.city.n)}</b><small class="sub">All news ›</small></div>${N.map(n=>`<small>${esc(n.t)}</small>`).join('')}</button>`}
