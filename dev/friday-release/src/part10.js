
/* ================= EXPERIENCE, DUOS, TALENT ASKS ================= */
const potOf=t=>t.pot==null?(t.pot=+Math.min(10,t.sk+rnd(.5,3)).toFixed(1)):t.pot;
const gxOf=t=>t.gx||(t.gx={});
function topGen(t){const g=gxOf(t),k=Object.keys(g).sort((a,b)=>g[b]-g[a])[0];const tot=Object.values(g).reduce((a,b)=>a+b,0);return k?{k,n:g[k],share:g[k]/tot,tot}:null}
function isSpec(t,gen){const g=gxOf(t)[gen]||0;return g>=5}
function typecast(t,gen,gen2){if(!(t.role==='hero'||t.role==='heroine'))return null;const tg=topGen(t);if(tg&&tg.tot>=6&&tg.share>=.7&&tg.k!==gen&&tg.k!==gen2)return tg.k;return null}
function tired(t){const w=(t.rw||[]).filter(x=>aw()-x<26).length;return w>=2}
const duoK=(a,b)=>a&&b?pKey(a,b):null;
function duoOf(p,role){const k=duoK(p.cast.dir,p.cast[role]),d=k&&(S.duos||{})[k];return d&&d.hits>=2?d:null}
function expQ(p){let q=0;const key=['hero','heroine','dir','writer'];key.forEach(r=>{const t=gTal(p.cast[r]);if(!t)return;const g=gxOf(t)[p.gen]||0;q+=Math.min(r==='dir'||r==='writer'?.2:.1,g*.025);if(tired(t))q-=.25});
 if(duoOf(p,'music'))q+=.25;if(duoOf(p,'writer'))q+=.25;
 const ps=S.passion;if(ps&&ps.until>=S.yr&&p.gen===ps.gen&&Object.values(p.cast).includes(ps.id))q+=.4;return q+sigQ(p)}
function expH(p){let h=1;['hero','heroine'].forEach(r=>{const t=gTal(p.cast[r]);if(t&&typecast(t,p.gen,p.gen2))h*=.92});return h*sigH(p)}
function v10Release(p,film){S.duos=S.duos||{};['music','writer'].forEach(r=>{const k=duoK(p.cast.dir,p.cast[r]);if(k){S.duos[k]=S.duos[k]||{films:0,hits:0};S.duos[k].films++}});
 CROLES.forEach(r=>{const t=gTal(p.cast[r]);if(t){t.rw=(t.rw||[]).concat(aw()).slice(-5);const g=gxOf(t);g[p.gen]=(g[p.gen]||0)+1;if(p.gen2)g[p.gen2]=(g[p.gen2]||0)+.5}});
 const ps=S.passion;if(ps&&ps.until>=S.yr&&p.gen===ps.gen&&Object.values(p.cast).includes(ps.id)){const t=gTal(ps.id);if(t){t.loy=clamp(loy(t)+25,0,100);news(t.n+' finally gets to make the '+gG(ps.gen).n.toLowerCase()+' film of their dreams. They give it everything.')}S.passion=null}}
function v10Finish(f){const v=f.v,grow=[];const cast=CROLES.map(r=>[r,gTal(f.cast[r])]).filter(x=>x[1]);
 const best=r=>Math.max(0,...cast.filter(x=>x[0]!==r).map(x=>x[1].sk));
 cast.forEach(([r,t])=>{const pot=potOf(t),room=Math.max(0,pot-t.sk),age=S.yr-t.born,af=age<30?1.3:age<45?1:age<60?.7:.4;
  const mentor=Math.max(0,(baseRole(r)==='hero'||baseRole(r)==='heroine'?Math.max(best(r),(gTal(f.cast.dir)||{sk:0}).sk):best(r))-t.sk)*.02;
  const gain=+Math.min(room,(.04+room*.07)*[.6,.8,1,1.2,1.35,1.5,1.7][v]*(1+f.tier*.1)*af+mentor).toFixed(2);
  if(gain>=.05){const old=t.sk;t.sk=+(t.sk+gain).toFixed(1);if(t.sk>old)grow.push({n:t.n,r,from:old,to:t.sk})}
  if(t.sk0==null)t.sk0=grow.find(g=>g.n===t.n)?grow.find(g=>g.n===t.n).from:t.sk;t.skH=(t.skH||[]).concat([[f.yr,t.sk]]).slice(-20);t.ms=t.ms||[];
  const ms=[];if([10,25,50,100].includes(t.films))ms.push(t.films+' films');if(v>=5&&!t.ms.includes('First blockbuster'))ms.push('First blockbuster');if(f.gross>=100&&!t.ms.includes('100 crore club'))ms.push('100 crore club');if(f.gross>=1000&&!t.ms.includes('1000 crore club'))ms.push('1000 crore club');if(isSpec(t,f.gen)&&!t.ms.includes(gG(f.gen).n+' specialist'))ms.push(gG(f.gen).n+' specialist');
  ms.forEach(m=>{t.ms.push(m);if(r==='hero'||r==='heroine'||r==='dir')news(t.n+' reaches a milestone: '+m+'.')})});
 f.grow=grow;
 if(v>=3)['music','writer'].forEach(r=>{const k=duoK(f.cast.dir,f.cast[r]);if(k&&S.duos[k]){S.duos[k].hits++;if(S.duos[k].hits===2){const a=gTal(f.cast.dir),b=gTal(f.cast[r]);if(a&&b)news(a.n+' and '+b.n+' are now a hit duo. Their films have a special touch.')}}});
 if(v>=4&&R()<.35&&!UI.queue.some(x=>x.k==='ask')){const t=gTal(pick([f.cast.hero,f.cast.heroine,f.cast.dir]));if(t&&!(t.ask>=S.yr))UI.queue.push({k:'ask',id:t.id,ty:pick(['raise','passion','brand'])})}}
function shAsk(s){const t=gTal(s.id);if(!t)return '<button class="btn" data-a="close">OK</button>';if(s.res)return `<h2>${esc(t.n)}</h2><div class="note">${esc(s.res)}</div><button class="btn" data-a="close">OK</button>`;
 if(!s.g)s.g=pick(GEN.filter(g=>g.id!==(topGen(t)||{}).k&&S.un.gen.includes(g.id))).id;const bc=fee(t)*1.5;
 const T={raise:[`${t.n} wants a raise`,`After this success, ${t.n} wants 25% more for every future film with you.`,'Agree to the raise','Say no'],passion:[`${t.n} has a dream project`,`${t.n} has always wanted to make a ${gG(s.g).n.toLowerCase()} film and wants your studio to back it within 2 years.`,'Promise to make it','Not interested'],brand:[`${t.n} wants a brand deal`,`${t.n} wants to be the face of your studio, with a ${cr(bc)} brand deal. Fans would love it.`,'Sign the deal ('+cr(bc)+')','Decline']}[s.ty];
 return `<small class="sub">Star request</small><div class="row"><div class="av" style="background:${t.col};width:64px;height:64px">${face(t,64)}</div><h2 style="flex:1">${T[0]}</h2></div><p>${T[1]}</p><div class="ppl"><button class="btn" data-a="ask" data-v="1">${T[2]}</button><button class="btn alt" data-a="ask" data-v="0">${T[3]}</button></div>`}
function askAct(s,yes){const t=gTal(s.id);t.ask=S.yr+1;
 if(s.ty==='raise'){if(yes){t.raise=+((t.raise||1)*1.25).toFixed(2);t.loy=clamp(loy(t)+15,0,100);s.res=t.n+' is happy. Their fee is now 25% higher, and loyalty is up.'}else{t.loy=clamp(loy(t)-20,0,100);if(R()<.3){t.away=S.yr;s.res=t.n+' is upset and signs a film with a rival studio this year.'}else s.res=t.n+' grumbles but stays. Loyalty drops.'}}
 else if(s.ty==='passion'){if(yes){S.passion={id:t.id,gen:s.g,until:S.yr+2};s.res='Make a '+gG(s.g).n.toLowerCase()+' film with '+t.n+' before the end of '+(S.yr+2)+'. They will give it everything.'}else{t.loy=clamp(loy(t)-10,0,100);s.res=t.n+' is disappointed.'}}
 else{if(yes){const c=fee(t)*1.5;if(S.cash<c){s.res='You cannot afford it right now. '+t.n+' understands.';return}S.cash-=c;t.loy=clamp(loy(t)+20,0,100);t.fans=+(tFans(t)*1.1).toFixed(1);S.fame=clamp(S.fame+1,0,100);s.res=t.n+' is now the face of '+S.name+'. Loyalty and fans are up.'}else{t.loy=clamp(loy(t)-10,0,100);s.res=t.n+' signs with a soft-drink brand instead.'}}save()}
function expTags(t,p){const o=[];if(p&&p.gen&&isLead(t)&&sigKnown(t)&&sigOf(t)===p.gen)o.push('<span class="tag g">⭐ Signature genre</span>');if(rostered(t))o.push('<span class="tag y">Signed: no fee</span>');if(p&&p.gen&&isSpec(t,p.gen))o.push('<span class="tag g">'+gG(p.gen).n+' specialist</span>');const tc=p&&typecast(t,p.gen,p.gen2);if(tc)o.push('<span class="tag r">Typecast as '+gG(tc).n.toLowerCase()+'</span>');if(tired(t))o.push('<span class="tag r">Tired: 2 films in 6 months</span>');
 if(p&&(t.role==='music'||t.role==='writer')&&p.cast.dir){const d=(S.duos||{})[duoK(p.cast.dir,t.id)];if(d&&d.hits>=2)o.push('<span class="tag g">Hit duo with the director</span>')}
 const ps=S.passion;if(ps&&ps.id===t.id&&ps.until>=S.yr)o.push('<span class="tag y">Dream: a '+gG(ps.gen).n.toLowerCase()+' film</span>');return o.join(' ')}
function expCard(t){const g=gxOf(t),ks=Object.keys(g).sort((a,b)=>g[b]-g[a]).slice(0,5),mx=Math.max(1,...ks.map(k=>g[k])),pot=potOf(t),room=pot-t.sk,h=t.skH||[];
 return `<div class="card"><h3>Experience</h3><div class="kv"><span>Room to grow</span><b>${room>2?'Lots':room>1?'Some':room>.3?'A little':'At their peak'}</b></div>${t.sk0!=null&&t.sk0!==t.sk?`<div class="kv"><span>Skill since their first film</span><b class="pos">${t.sk0} → ${t.sk}</b></div>`:''}
 ${ks.length?ks.map(k=>`<div style="display:grid;grid-template-columns:110px minmax(0,1fr) 34px;gap:8px;align-items:center;font-size:13px"><span>${gG(k).n}</span><div class="bar" style="height:7px"><i style="width:${g[k]/mx*100}%"></i></div><b style="text-align:right">${g[k]%1?g[k].toFixed(1):g[k]}</b></div>`).join(''):'<p class="sub">No films yet.</p>'}
 ${(t.ms||[]).length?`<div class="chips">${t.ms.map(m=>`<span class="tag y">🏅 ${esc(m)}</span>`).join('')}</div>`:''}</div>`}
