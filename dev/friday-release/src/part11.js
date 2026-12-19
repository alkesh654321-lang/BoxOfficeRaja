
/* ================= MULTI-STARRERS ================= */
const XROLES=['hero2','heroine2'],CROLES=ROLES.concat(XROLES);
ROLE_N.hero2='Second hero';ROLE_N.heroine2='Second heroine';
const baseRole=r=>r==='hero2'?'hero':r==='heroine2'?'heroine':r;
const isMulti=p=>!!(p.cast.hero2||p.cast.heroine2);
function multiStar(p){let s=0;const a=gTal(p.cast.hero2),b=gTal(p.cast.heroine2);if(a)s+=spEff(a,p.ind)*.6*.55;if(b)s+=spEff(b,p.ind)*.4*.55;return s/10}
function multiQ(p){if(!isMulti(p))return 0;let q=['com','act','fam','pat','myth','his','mil','sup','fan'].includes(p.gen)?.25:['thr','hor','bio','soc','mys','pol','kid'].includes(p.gen)?-.15:0;
 const H=[p.cast.hero,p.cast.hero2].filter(Boolean),He=[p.cast.heroine,p.cast.heroine2].filter(Boolean);let j=0;H.forEach(h=>He.forEach(x=>{const d=(S.pairs||{})[pKey(h,x)];if(d&&d.hits>=2)j=1}));if(j&&!jodi(p))q+=.2;return q}
function multiH(p){return isMulti(p)?(p.cast.hero2&&p.cast.heroine2?1.18:1.1):1}
function multiM(p){let m=0;XROLES.forEach(r=>{const t=gTal(p.cast[r]);if(t&&t.ind!==p.ind&&t.sp>=7&&p.ind!=='hw'&&t.ind!=='hw')m+=gI(t.ind).M*.15});return m}
const MEVTS=[
 {t:'Screen time fight',d:p=>{const [a,b]=duel(p);return a.n+' and '+b.n+' both want the bigger role.'},o:[['Give the first lead more scenes',p=>{const [a,b]=duel(p);b.loy=clamp(loy(b)-15,0,100);p.mods.q-=.1;return b.n+' is unhappy, but shooting goes on.'}],['Rewrite to split it equally',p=>{const [a,b]=duel(p),c=TIER[p.tier].c*era()*.05;S.cash-=c;p.mods.q+=.1;a.loy=clamp(loy(a)+5,0,100);b.loy=clamp(loy(b)+5,0,100);return 'The rewrite costs '+cr(c)+'. Both stars are happy and the film is better balanced.'}]]},
 {t:'Billing order fight',d:p=>{const [a,b]=duel(p);return 'Whose name comes first on the poster, '+a.n+' or '+b.n+'?'},o:[['The first lead goes first',p=>{const [a,b]=duel(p);b.loy=clamp(loy(b)-12,0,100);return b.n+' sulks, but agrees.'}],['Alphabetical order',p=>{const [a,b]=duel(p);a.loy=clamp(loy(a)-4,0,100);b.loy=clamp(loy(b)-4,0,100);p.mods.h*=1.03;return 'Nobody is fully happy, but the media loves the drama.'}]]},
 {t:'Off-screen friendship',d:p=>{const [a,b]=duel(p);return a.n+' and '+b.n+' have become best friends on set. Fans are loving their photos.'},o:[['Promote the friendship',p=>{p.mods.h*=1.1;return 'The friendship trends everywhere. Hype is up.'}],['Keep it low-key',()=> 'The stars enjoy their privacy.']]}];
function duel(p){const a=gTal(p.cast.hero2?p.cast.hero:p.cast.heroine),b=gTal(p.cast.hero2||p.cast.heroine2);return [a,b]}
function multiPick(p){return XROLES.map(r=>{const br=baseRole(r);const shown=p.xs&&p.xs[r];if(!shown&&!p.cast[r])return `<button class="btn alt" data-a="wx" data-v="${r}">+ Add a ${ROLE_N[r].toLowerCase()}</button>`;
 const L=eligible(br,p.ind).filter(t=>t.id!==p.cast[br]),sel=p.cast[r]?[gTal(p.cast[r])]:[],list=sel.concat(L.filter(t=>t.id!==p.cast[r]).slice(0,6));
 return `<div class="lbl">${ROLE_N[r]}</div><div class="ppl">${list.map(t=>talRow(t,p.cast[r]===t.id,'cast',p.ind).replace('data-a="cast"','data-a="cast" data-k="'+r+'"')).join('')}<button class="btn alt" data-a="wxno" data-v="${r}">No ${ROLE_N[r].toLowerCase()}</button></div>`}).join('')}
function multiFb(p){if(!isMulti(p))return [];const o=[];o.push(p.cast.hero2&&p.cast.heroine2?'A four-star ensemble: the multi-starrer buzz was huge.':'The multi-starrer buzz pulled in extra crowds.');if(['com','act','fam','pat','myth','his','mil','sup','fan'].includes(p.gen))o.push('An ensemble suits this genre perfectly.');else if(['thr','hor','bio','soc','mys','pol','kid'].includes(p.gen))o.push('Too many stars crowded a story that needed focus.');if(multiM(p))o.push('Fans of the cross-industry star came from their home state too.');return o}

/* ================= CONTRACT FILMS ================= */
const BRANDS=['Sona Soap','Chai Garam Tea','Zoom Scooters','Raja Rasoi Masala','Taaza Cola','Moti Hair Oil','Bijli Fans','Shaan Cement'];
const CTYPE={
 ad:{n:'Ad film',roles:['dir','hero'],wk:3,fee:.1,tgt:5.5,yr:1995},
 mv:{n:'Music video',roles:['dir','music','heroine'],wk:3,fee:.09,tgt:5.5,yr:1995},
 studio:{n:'Film for a rival studio',roles:['dir','writer','hero','heroine','music','cine'],wk:12,fee:1.2,tgt:6.8,yr:1997,fame:10},
 govt:{n:'Government film',roles:['dir','writer','hero','heroine'],wk:10,fee:.8,tgt:6.5,yr:1998,fame:15},
 vfx:{n:'Hollywood VFX job',roles:['dir','cine'],wk:10,fee:6,tgt:7,yr:2005,dept:'vfx'},
 ott:{n:'OTT original',roles:['dir','writer','hero','heroine','cine'],wk:14,fee:3,tgt:7,yr:2016}};
const ctr=()=>S.ctr||(S.ctr={offers:[],jobs:[],rep:20,next:0});
function ctrGen(){const C=ctr(),types=Object.keys(CTYPE).filter(k=>{const t=CTYPE[k];return S.yr>=t.yr&&S.fame>=(t.fame||0)&&(!t.dept||S.un.dept.includes(t.dept))});C.offers=[];
 const n=1+(R()<.6?1:0)+(S.office>=2?1:0);for(let i=0;i<n;i++){const k=pick(types),t=CTYPE[k],gen=k==='govt'?pick(['soc','pat'].filter(g=>S.un.gen.includes(g)).concat(['fam'])):k==='vfx'?'sci':pick(S.un.gen),ind=k==='vfx'||k==='ad'||k==='mv'?'bw':pick(S.un.ind.filter(x=>x!=='hw'));
  const client=k==='ad'?pick(BRANDS):k==='mv'?pick(['Rhythm Records','Taal Music','Sur Sangam Audio']):k==='studio'?pick(S.rivals).n:k==='govt'?'Ministry of Culture':k==='vfx'?pick(['Silver Peak Pictures','Bluewave Studios','Atlas Films']):pick(PLAT);
  const tgt=+(t.tgt+rnd(-.3,.6)+(C.rep>60?.4:0)).toFixed(1),fee=t.fee*era()*(1+C.rep/150)*(1+S.office*.2)*rnd(.85,1.15);
  C.offers.push({id:'c'+aw()+i,k,client,gen,ind,tgt,fee,wk:t.wk,exp:aw()+6})}C.next=aw()+10}
function ctrTick(){const C=ctr();if(aw()>=C.next)ctrGen();C.offers=C.offers.filter(o=>o.exp>aw());
 C.jobs.slice().forEach(j=>{j.done++;if(!j.ev&&j.done>=Math.round(j.wk/2)&&j.wk>=8){j.ev=1;if(R()<.3)UI.queue.push({k:'cev',id:j.id})}if(j.done>=j.wk)ctrFinish(j)})}
function ctrQuality(j){const ts=j.roles.map(r=>gTal(j.cast[r])).filter(Boolean);let q=2+ts.reduce((a,t)=>a+t.sk,0)/ts.length*.62+ts.reduce((a,t)=>a+Math.min(.15,(gxOf(t)[j.gen]||0)*.03),0)+(S.un.dept.includes('script')&&j.roles.includes('writer')?.4:0)+(j.k==='vfx'&&S.un.dept.includes('vfx')?.5:0)+(j.q||0)+rnd(-.8,.8);return clamp(q,1,10)}
function ctrFinish(j){const C=ctr(),q=+ctrQuality(j).toFixed(1),ok=q>=j.tgt,great=q>=j.tgt+1.5;let pay=j.fee*.7*(ok?1:.55)+(great?j.fee*.25:0);S.cash+=pay;led('ctr',pay);
 C.rep=clamp(C.rep+(great?6:ok?3:-8)*(j.wk>=8?1:.4),0,100);const rp=Math.round(2+q*.6);S.rp+=rp;if(ok&&j.k==='govt')S.fame=clamp(S.fame+2,0,100);else if(ok)S.fame=clamp(S.fame+.5,0,100);
 const grow=[];j.roles.forEach(r=>{const t=gTal(j.cast[r]);if(!t)return;t.busy=0;t.films++;const g=gxOf(t);g[j.gen]=(g[j.gen]||0)+(j.wk>=8?1:.3);const room=Math.max(0,potOf(t)-t.sk),gain=+Math.min(room,(.03+room*.05)*(j.wk>=8?1:.4)).toFixed(2);if(gain>=.05){const o=t.sk;t.sk=+(t.sk+gain).toFixed(1);if(t.sk>o)grow.push({n:t.n,r,from:o,to:t.sk})}});
 C.jobs=C.jobs.filter(x=>x!==j);C.done=(C.done||0)+1;news(j.client+(ok?' is happy with your ':' is disappointed with your ')+CTYPE[j.k].n.toLowerCase()+'.');
 UI.queue.push({k:'cdone',j:{...j,q,ok,great,pay:pay+j.fee*.3-(j.crew||0),rp,grow,rep:C.rep}})}
function ctrStart(o,cast){const C=ctr(),t=CTYPE[o.k];const crew=t.roles.reduce((a,r)=>a+(gTal(cast[r])?fee(gTal(cast[r]))*.4*(o.wk/10):0),0);const j={...o,roles:t.roles,cast,done:0,id:o.id,crew};S.cash+=o.fee*.3-crew;led('ctr',o.fee*.3-crew);t.roles.forEach(r=>{const x=gTal(cast[r]);if(x)x.busy=j.id});C.jobs.push(j);C.offers=C.offers.filter(x=>x.id!==o.id);news('You sign a '+t.n.toLowerCase()+' with '+o.client+'.');save()}
const usedSlots=()=>S.prods.length+ctr().jobs.length;
function ctrCard(){const C=ctr();if(!C.offers.length&&!C.jobs.length)return '';
 return `<div class="card"><div class="row"><h3 style="flex:1">Contract offers</h3><span class="tag">Client reputation ${Math.round(C.rep)}</span></div><p class="sub" style="margin:0">Make films for others: a fixed fee, no box office. Your cast and crew gain experience.</p>
 ${C.jobs.map(j=>`<div class="note">🎬 ${CTYPE[j.k].n} for ${esc(j.client)}: ${j.wk-j.done} weeks left</div>`).join('')}
 ${C.offers.map(o=>{const t=CTYPE[o.k];return `<div class="pp" style="grid-template-columns:1fr auto"><div><b>${t.n}</b><small>${esc(o.client)} · ${o.k==='ad'||o.k==='mv'?'':gG(o.gen).n.toLowerCase()+' · '}${o.wk} weeks · quality target ${o.tgt}<br>Needs: ${t.roles.map(r=>ROLE_N[r].toLowerCase()).join(', ')} · offer ends in ${o.exp-aw()} weeks</small></div><div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end"><b class="pos">${cr(o.fee)}</b><button class="btn" style="padding:7px 10px;font-size:13px" data-a="ctake" data-v="${o.id}" ${usedSlots()>=slots()?'disabled':''}>Take</button></div></div>`}).join('')}
 ${C.offers.length&&usedSlots()>=slots()?'<p class="sub">All your production slots are busy.</p>':''}</div>`}
function shCtr(s){const o=ctr().offers.find(x=>x.id===s.id);if(!o)return '<button class="btn" data-a="close">Close</button>';const t=CTYPE[o.k];s.cast=s.cast||{};
 const est=()=>{const ts=t.roles.map(r=>gTal(s.cast[r])).filter(Boolean);return ts.length===t.roles.length?clamp(2+ts.reduce((a,x)=>a+x.sk,0)/ts.length*.62,1,10):null},e=est();
 return `<div class="row"><h2 style="flex:1">${t.n}</h2><button class="btn alt" data-a="close">✕</button></div><p class="sub">For ${esc(o.client)}. Fee ${cr(o.fee)} (30% now, the rest on delivery). Beat ${o.tgt} quality for the full fee, and ${(o.tgt+1.5).toFixed(1)} for a 25% bonus. Below target pays much less.</p>
 ${t.roles.map(r=>`<div class="lbl">${ROLE_N[r]}</div><div class="ppl">${castList(r,{ind:o.ind,cast:s.cast}).slice(0,6).map(x=>talRow(x,s.cast[r]===x.id,'ccast',o.ind).replace('data-a="ccast"','data-a="ccast" data-k="'+r+'"')).join('')}</div>`).join('')}
 ${e!=null?`<div class="kv"><span>Crew fees (you pay them)</span><b class="neg">${cr(t.roles.reduce((a,r)=>a+fee(gTal(s.cast[r]))*.4*(o.wk/10),0))}</b></div>`:''}${e!=null?`<div class="note ${e>=o.tgt?'g':'r'}">Expected quality around ${e.toFixed(1)} (target ${o.tgt}). Skill matters most here; fame does not.</div>`:''}
 <button class="btn" data-a="cstart" ${e!=null?'':'disabled'}>Start the job</button>`}
function shCdone(s){const j=s.j;return `<small class="sub">Contract delivered</small><h2>${CTYPE[j.k].n} for ${esc(j.client)}</h2><div class="mq"><div class="mqi"><small style="color:var(--mu)">Quality ${j.q} (target ${j.tgt})</small><div class="vd ${j.great?'v5':j.ok?'v3':'v0'}">${j.great?'Client thrilled':j.ok?'Client happy':'Client unhappy'}</div><div class="big" style="font-size:24px">${cr(j.pay)}</div><small style="color:var(--mu)">earned after paying the crew</small></div></div>
 <div class="kv"><span>Client reputation</span><b>${Math.round(j.rep)}</b></div><div class="kv"><span>Research points</span><b>+${j.rp}</b></div>${j.grow.map(g=>`<div class="kv"><span>${esc(g.n)}</span><b class="pos">${g.from} → ${g.to}</b></div>`).join('')}<button class="btn" data-a="close">Back to the studio</button>`}
function shCev(s){const j=ctr().jobs.find(x=>x.id===s.id);if(!j)return '<button class="btn" data-a="close">OK</button>';if(s.res)return `<h2>Client feedback</h2><div class="note">${esc(s.res)}</div><button class="btn" data-a="close">OK</button>`;
 return `<small class="sub">${CTYPE[j.k].n} for ${esc(j.client)}</small><h2>The client wants changes</h2><p>${esc(j.client)} has seen the rough cut and wants several scenes redone.</p><div class="ppl"><button class="btn" data-a="cev" data-v="1">Make the changes (+2 weeks)</button><button class="btn alt" data-a="cev" data-v="0">Push back</button></div>`}
function cevAct(s,yes){const j=ctr().jobs.find(x=>x.id===s.id);if(!j)return;if(yes){j.wk+=2;j.q=(j.q||0)+.4;s.res='The changes make the film better. The client is pleased.'}else{ctr().rep=clamp(ctr().rep-5,0,100);j.q=(j.q||0)-.2;s.res='The client grumbles. Reputation drops a little.'}save()}
