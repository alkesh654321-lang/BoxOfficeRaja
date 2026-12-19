
/* ================= UI HELPERS ================= */
function poster(f,cls){const g=gG(f.gen),i=gI(f.ind),c=f.cast||{},hh=[gTal(c.hero),gTal(c.heroine)].filter(Boolean);return `<div class="pst ${cls||''}" style="background:linear-gradient(160deg,${g.col[0]},#120A24 95%)"><div class="sun" style="background:radial-gradient(circle,${g.col[1]},transparent 70%)"></div>${hh.length?`<div class="pfc">${hh.map(t=>face(t,64)).join('')}</div>`:''}<div class="pt">${esc(f.title)}</div><div class="pi">${i.l} · ${genName(f.gen,f.gen2)}</div></div>`}
const starTxt=sp=>'★'.repeat(Math.max(1,Math.round(sp/2)))+'☆'.repeat(5-Math.max(1,Math.round(sp/2)));
function fitLbl(v){return v===undefined?'<span class="stars" style="color:var(--mu)">? untested</span>':v>=2?'<span class="stars">★★★ great</span>':v===1?'<span class="stars">★★ good</span>':v===0?'<span class="stars">★ okay</span>':'<span class="stars" style="color:var(--bad)">✗ poor</span>'}
const initials=n=>n.split(' ').map(x=>x[0]).join('').slice(0,2);
const dateTxt=()=>'Week '+S.wk+', '+S.yr;
function phaseOf(p){const r=p.done/p.wks;return p.waiting?3:r<.25?0:r<.75?1:2}

/* ================= RENDER ================= */
function morph(el,html){const t=document.createElement('template');t.innerHTML=html;mNodes(el,t.content)}
function mNodes(a,b){const A=[...a.childNodes],B=[...b.childNodes];for(let i=0;i<Math.max(A.length,B.length);i++){const x=A[i],y=B[i];if(!y){x.remove();continue}if(!x){a.appendChild(y);continue}
 if(x.nodeType!==y.nodeType||x.nodeName!==y.nodeName){a.replaceChild(y,x);continue}if(x.nodeType===3){if(x.textContent!==y.textContent)x.textContent=y.textContent;continue}if(x.nodeType!==1){continue}if(x.isEqualNode(y))continue;
 const xa=x.attributes,ya=y.attributes;let same=xa.length===ya.length&&x.nodeName!=='svg'&&x.nodeName!=='INPUT';if(same)for(const at of ya){if(x.getAttribute(at.name)!==at.value){same=false;break}}if(same)mNodes(x,y);else a.replaceChild(y,x)}}
function render(){if(!S)return;const n=$('app');
 morph(n,`<div class="top"><div class="tr1"><button class="logo" data-a="menu">${esc(S.name)}<small>${fameTitle(S.fame)}</small></button><button class="gear" data-a="menu" aria-label="Settings and restart">⚙️</button><div class="spd">${['⏸','▶','▶▶','▶▶▶'].map((t,i)=>`<button class="${S.spd===i?'on':''}" data-a="spd" data-v="${i}" aria-label="${['Pause','Play','Fast','Fastest'][i]}">${t}</button>`).join('')}</div></div>
 <div class="tr2"><div class="st"><small>Cash</small><b class="${S.cash<0?'neg':''}">${cr(S.cash)}</b></div><div class="st"><small>${S.yr}</small><b>Week ${S.wk}</b></div><div class="st"><small>Fame</small><b>${Math.round(S.fame)}</b></div><div class="st"><small>Research</small><b>${Math.round(S.rp)} pts</b></div></div>
 <div class="wkbar"><i style="width:${S.wk/52*100}%"></i></div></div><main>${({studio:vStudio,films:vFilms,stars:vStars,lab:vLab,emp:()=>vEmpTabs()+(UI.et==='ch'?vCharts():UI.et==='pl'?vPnl():UI.et==='bs'?vBs():vEmp()+dealCard()),rivals:vRivals})[UI.tab]()}</main>`);
 const T=[['studio','🎬','Studio'],['films','🎞️','Films'],['stars','⭐','Stars'],['lab','🔬','Research'],['emp','🏛️','Empire'],['rivals','🏆','Rivals']];
 morph($('tabs'),T.map(t=>`<button class="${UI.tab===t[0]?'on':''} ${t[0]==='lab'&&canBuyAny()?'dot':''}" data-a="tab" data-v="${t[0]}"><i>${t[1]}</i>${t[2]}</button>`).join(''))}
function canBuyAny(){return GEN.some(g=>!S.un.gen.includes(g.id)&&S.rp>=g.rp)||TOP.some(t=>!S.un.top.includes(t.id)&&S.rp>=t.rp)}
function vStudio(){let h='';
 h+=lvlCard();h+=sponCard();if(S.films.length||S.prods.length)h+=calCard();if(!S.films.length&&!S.prods.length)h+=`<div class="hero"><h1>Friday Release</h1><div style="font:600 13px/1 var(--bd);letter-spacing:.22em;text-transform:uppercase;color:var(--gd2);margin:12px 0 14px">Studio Empire</div><p>From a chawl office to the biggest studio in the world. Pick the right story, the right stars and the right Friday.</p></div>`;
 S.prods.forEach(p=>{const ph=phaseOf(p),i=gI(p.ind),g=gG(p.gen);h+=`<div class="card"><div class="prod">${poster(p)}<div style="display:flex;flex-direction:column;gap:7px"><h3>${esc(p.title)}</h3><span class="sub" style="margin:0">${i.n} · ${genName(p.gen,p.gen2)} · ${gT(p.top).n}</span>
  <div class="ph">${['Script','Shooting','Editing','Release'].map((x,k)=>`<span class="${k===ph?'on':k<ph?'dn':''}">${x}</span>`).join('')}</div><div class="bar"><i style="width:${p.done/p.wks*100}%"></i></div>
  <span class="sub" style="margin:0">${p.waiting?'Ready. Waiting for '+nextFest().n+' in '+nextFest().in+' weeks.':(p.wks-p.done)+' weeks to release'+(p.hold?' (then held for the next festival)':'')}</span></div></div></div>`});
 const free=slots()-usedSlots();
 h+=free>0?`<button class="btn big" data-a="new">🎬 Make a new film</button>`:`<div class="note">All your production slots are busy. ${S.office<2?'A bigger office lets you shoot more films at once.':''}</div>`;
 h+=ctrCard();
 S.runs.forEach(r=>{const f=S.films.find(x=>x.id===r.id),mx=Math.max(...f.weeks);h+=`<div class="card"><div class="row"><b style="flex:1">🎟️ ${esc(f.title)} in cinemas</b><span class="tag">week ${r.i} of run</span></div>
  <div class="wk">${f.weeks.slice(0,r.i).map(w=>`<i style="height:${w/mx*100}%"></i>`).join('')}</div><div class="kv"><span>Collected so far</span><b>${cr(f.weeks.slice(0,r.i).reduce((a,b)=>a+b,0))}</b></div><div class="kv"><span>Critics</span><b>${f.crit}/10</b></div></div>`});
 h+=`<div class="card"><h3>${S.yr} targets</h3>${S.goals.map(g=>{const ok=goalOk(g);return `<div class="goal ${ok?'ok':''}"><i>${ok?'✓':''}</i>${g.txt}</div>`}).join('')}<p class="sub">Each target hit pays research points and cash at the end of the year. Hit all three for extra fame.</p></div>`;
 h+=`<div class="card"><h3>What audiences want in ${S.yr}</h3><div class="row"><span class="tag g">🔥 Hot: ${gG(S.trend.hot).n}</span>${S.trend.combo?`<span class="tag y">✨ Hot combo: ${genName(S.trend.combo[0],S.trend.combo[1])}</span>`:''}<span class="tag r">❄️ Tired of: ${gG(S.trend.cold).n}</span></div>${S.rvRel&&S.rvRel.until>=aw()?`<div class="note r">${esc(S.rvRel.n)}'s big film ${esc(S.rvRel.t)} is in cinemas. Anything you release in the next ${S.rvRel.until-aw()+1} week(s) opens 15% smaller.</div>`:''}<p class="sub">Next festival: ${nextFest().n} in ${nextFest().in} weeks. Festival releases open 45% bigger, but rivals may clash.</p></div>`;
 h+=`<div class="card"><h3>Film news</h3><div class="news">${S.news.slice(0,7).map(x=>`<p><small>Week ${x.wk}, ${x.yr}</small>${esc(x.t)}</p>`).join('')}</div></div>`;return h}
function goalOk(g){return g.k==='rel'?S.yr0.films>=g.v:g.k==='hit'?S.yr0.hits>=1:g.k==='bo'?S.yr0.bo>=g.v:g.k==='crit'?S.yr0.bestQ>=8:g.k==='ng'?!!S.yr0.newGen:!!S.yr0.newInd}
function vFilms(){if(!S.films.length)return `<div class="card"><h3>No films yet</h3><p class="sub">Your films and their box office will show here.</p></div>`;
 const hits=S.films.filter(f=>f.final&&f.v>=3).length,best=[...S.films].sort((a,b)=>b.gross-a.gross)[0];
 return `<div class="card"><h3>Your filmography</h3><div class="kv"><span>Films released</span><b>${S.films.length}</b></div><div class="kv"><span>Hits or better</span><b>${hits}</b></div><div class="kv"><span>Total box office</span><b>${cr(S.totBO)}</b></div><div class="kv"><span>Biggest film</span><b>${esc(best.title)} (${cr(best.gross)})</b></div><div class="kv"><span>Hit streak</span><b>${S.streak} now · best ${S.bestStreak}</b></div><div class="kv"><span>Fans</span><b>${fansTxt(S.fans)}</b></div></div>
 ${achCard()}${frCard()}<div class="films">${[...S.films].reverse().slice(0,UI.fN||20).map(f=>`<button class="fl" data-a="film" data-v="${f.id}">${poster(f)}<small>${f.final?`<b class="v${f.v}">${VERD[f.v]}</b>`:'In cinemas'}<br>${cr(f.gross)} · ${f.yr}</small></button>`).join('')}</div>${S.films.length>(UI.fN||20)?`<button class="btn alt" data-a="fmore" style="margin-top:10px">Show older films (${S.films.length-(UI.fN||20)} more)</button>`:''}`}
function talRow(t,on,act,ind){const busy=isBusy(t),lock=!canHire(t);const sp=ind?spEff(t,ind):t.sp;
 return `<button class="pp ${on?'on':''} ${busy||lock?'lock':''}" ${act==='prof'||act&&!busy&&!lock?`data-a="${act}" data-v="${t.id}"`:''}><div class="av" style="background:${t.col}">${face(t)}</div><div><b>${esc(t.n)}${t.own?' <span class="tag y">your discovery</span>':''}</b><small>${isLead(t)?'⭐ '+sigTxt(t)+' · ':''}${starTxt(sp)} ${sp<t.sp?'(outside home industry) ':''}· skill ${t.own&&!t.films?'?':t.sk} · age ${S.yr-t.born}${t.films?' · '+t.films+' films, '+t.hits+' hits':''}</small>${act==='cast'&&UI.sheet&&UI.sheet.p?'<br>'+relTags(t,UI.sheet.p):loy(t)>=70?' <span class="tag y">loyal</span>':''}${busy?(t.busy?'<small> · busy shooting</small>':'<small> · shooting for a rival</small>'):lock?`<small> · needs studio fame ${needFame(t)}</small>`:''}</div><div class="fee">${rostered(t)?'<span class="tag y">Signed</span>':cr(fee(t,UI.sheet&&UI.sheet.p?UI.sheet.p.tier:0))}</div></button>`}
function vStars(){UI.sind=UI.sind&&S.un.ind.includes(UI.sind)?UI.sind:S.un.ind[0];const RC=rosterCard();const L=r=>{const a=S.tal.filter(t=>t.ind===UI.sind&&t.role===r);return a.filter(t=>t.own).sort((x,y)=>y.sp-x.sp).concat(a.filter(t=>!t.own).sort((x,y)=>y.sp-x.sp).slice(0,10))};
 return RC+`<div class="card"><h3>Star directory</h3><div class="chips">${S.un.ind.map(i=>`<button class="chip ${UI.sind===i?'on':''}" data-a="sind" data-v="${i}">${gI(i).n}</button>`).join('')}</div><p class="sub">Bigger stars bring bigger openings but cost more and only work with famous studios. Launch a newcomer cheaply and turn them into a superstar.</p><div class="btns"><button class="btn alt" data-a="launch" data-v="hero">Launch a new hero</button><button class="btn alt" data-a="launch" data-v="heroine">Launch a new heroine</button></div></div>`+
 [['hero','Heroes'],['heroine','Heroines'],['dir','Directors'],['writer','Writers'],['cine','Cinematographers'],['music','Music directors']].map(r=>`<div class="card"><h3>${r[1]}</h3><div class="ppl">${L(r[0]).map(t=>talRow(t,false,'prof')).join('')}</div></div>`).join('')}
function labRow(name,desc,cost,owned,act,kind,id,dis){return `<div class="kv" style="align-items:center"><span style="color:var(--iv)"><b>${name}</b>${desc?`<br><small style="color:var(--mu)">${desc}</small>`:''}</span>${owned?'<span class="tag g">Owned</span>':`<button class="btn ${dis?'alt':''}" style="padding:8px 11px;font-size:13px;white-space:nowrap" data-a="${act}" data-k="${kind}" data-v="${id}">${cost}</button>`}</div>`}
function vLab(){const o=OFFICE[S.office+1];
 let h=`<div class="card"><h3>Research points: ${Math.round(S.rp)}</h3><p class="sub">Every film earns research points. Better films and new combinations earn more. Spend them on new genres, stories, cities and departments.</p></div>`;
 h+=`<div class="card">${officeArt(S.office,'sm')}<h3>Studio: ${OFFICE[S.office].n}</h3><p class="sub">Rent ${cr(OFFICE[S.office].up*era()*52)} a year · ${slots()} film${slots()>1?'s':''} at a time · budgets up to ${TIER.filter(t=>t.o<=S.office).slice(-1)[0].n}</p>${o?labRow('Move to '+o.n,'Needs fame '+o.fame+' (you have '+Math.round(S.fame)+')',cr(o.c*era()),0,'buy','office','x',S.fame<o.fame||S.cash<o.c*era())+officeArt(S.office+1,'next'):'<p class="sub">You own the biggest studio there is.</p>'}</div>`;
 h+=`<div class="card"><h3>Film industries</h3>${IND.map(i=>labRow(i.n+' ('+i.l+')',i.rp?'Open an office in '+i.city+(i.c?' · plus '+cr(i.c*era())+' cash':'')+(i.needOffice?' · needs a Mega studio':''):'Your home base',i.rp+' pts',S.un.ind.includes(i.id),'buy','ind',i.id,S.rp<i.rp)).join('')}</div>`;
 h+=`<div class="card"><h3>Genres</h3>${GEN.map(g=>labRow(g.e+' '+g.n,'',g.rp+' pts',S.un.gen.includes(g.id),'buy','gen',g.id,S.rp<g.rp)).join('')}</div>`;
 h+=`<div class="card"><h3>Story topics</h3>${TOP.map(t=>labRow(t.n,'',t.rp+' pts',S.un.top.includes(t.id),'buy','top',t.id,S.rp<t.rp)).join('')}</div>`;
 h+=`<div class="card"><h3>Departments</h3>${DEPT.map(d=>labRow(d.n,d.d+(d.yr&&S.yr<d.yr?' Available from '+d.yr+'.':''),d.rp+' pts'+(d.c?' + '+cr(d.c*era()):''),S.un.dept.includes(d.id),'buy','dept',d.id,S.rp<d.rp)).join('')}</div>`;return h}
function vRivals(){const tab=S.rivals.map(v=>({n:v.n,bo:v.yrBO,tot:v.tot+v.yrBO})).concat([{n:S.name,bo:S.yr0.bo,tot:S.totBO,me:1}]).sort((a,b)=>b.bo-a.bo);
 return `<div class="card"><h3>Box office race ${S.yr}</h3><table>${tab.map((x,i)=>`<tr class="${x.me?'me':''}"><td>#${i+1}</td><td>${esc(x.n)}</td><td>${cr(x.bo)}</td></tr>`).join('')}</table><p class="sub">Beat every rival studio in a year to become number one.</p><div class="kv"><span>Your share of Indian box office last year</span><b>${Math.round((S.lastIn||0)/natBO()*100)}%</b></div>${mktSat()<.95?`<div class="note y">Your market share is so big that audiences are tiring of your banner. New Indian films open ${Math.round((1-mktSat())*100)}% smaller. Fewer, bigger films, Hollywood or your businesses can keep you growing.</div>`:''}</div>
 <div class="card"><h3>All-time box office</h3><table>${[...tab].sort((a,b)=>b.tot-a.tot).map((x,i)=>`<tr class="${x.me?'me':''}"><td>#${i+1}</td><td>${esc(x.n)}</td><td>${cr(x.tot)}</td></tr>`).join('')}</table></div>
 <div class="card"><h3>Your awards</h3>${S.awards.length?S.awards.slice().reverse().map(a=>`<div class="note y">🏆 ${esc(a)}</div>`).join(''):'<p class="sub">Make a film with a critics score above 8 to win Best Film at the year-end awards.</p>'}</div>`}

/* ================= SHEETS ================= */
function renderSheet(){const s=UI.sheet;if(!s){$('sheet').innerHTML='';return}const old=document.querySelector('.shb'),top=old&&UI.lastK===s.k+(s.st||'')?old.scrollTop:0;UI.lastK=s.k+(s.st||'');
 const body=({new:shNew,rel:shRel,final:shFinal,film:shFinal,ev:shEv,year:shYear,bust:shBust,menu:shMenu,paper:shPaper,clash:shClash,shareimg:shShareimg,promo:shPromo,lvl:shLvl,poach:shPoach,disc:shDisc,prof:shProf,ind:shInd,awards:shAwards,ott:shOtt,reset:shReset,sign:shSign,fire:shFire,renew:shRenew,cbr:shCbr,tvlib:shTvlib,tvr:shTvr,bdet:shBdet,permit:shPermit,ask:shAsk,ctr:shCtr,cdone:shCdone,cev:shCev})[s.k](s)+(UI.queue.length?`<div class="qmore">${UI.queue.length} more waiting</div>`:'');
 const ob=document.querySelector('.shb');if(ob&&UI.shown===s){morph(ob,body)}else{$('sheet').innerHTML=`<div class="sh anim"><div class="shb" role="dialog">${body}</div></div>`;const b=document.querySelector('.shb');if(b)b.scrollTop=top;UI.shown=s}if(s.k==='rel'||s.k==='final'||s.k==='awards'){if(UI.animFor!==s){UI.animFor=s;runReveal();const f=s.id&&S.films.find(x=>x.id===s.id);sfx(s.k==='rel'?'drum':s.k==='awards'?'chime':f&&f.v>=5?'big':f&&f.v>=3?'fanfare':f&&f.v<=1?'flop':'chime')}else skipReveal()}}
function newP(seq){const last=S.films[S.films.length-1];return {title:'',ind:last?last.ind:'bw',gen:null,top:null,cast:{},tier:0,alloc:[25,25,25,25],mkt:1,hold:0,pan:0,seq:0,terr:[],gen2:null,tone:'bal',cert:'UA',ing:[]}}
function eligible(role,ind){return S.tal.filter(t=>t.role===role&&(ind==='hw'?t.ind==='hw':t.ind===ind||(S.yr>=2015&&t.sp>=8.5&&t.ind!=='hw'))).sort((a,b)=>(canHire(b)-canHire(a))||spEff(b,ind)-spEff(a,ind))}
function castList(role,p){const e=eligible(role,p.ind),own=e.filter(t=>t.own||t.id===p.cast[role]);return own.concat(e.filter(t=>!own.includes(t)).slice(0,7))}
function shNew(s){const p=s.p,st=s.st;let h=`<div class="row"><h2 style="flex:1">${p.seq?'Sequel: ':''}New film</h2><button class="btn alt" data-a="close">✕</button></div>`+stepsBar(st)+filmBar(p,st)+coachBar(st);
 if(st===0){h+=storyStep(p)}
 else if(st===1){h+=styleStep(p)}
 else if(st===2){h+=ROLES.map(r=>[r,ROLE_N[r]]).map(r=>`<div class="lbl rlbl"><span>${({hero:'🦸',heroine:'💃',dir:'🎬',writer:'✍️',music:'🎵',cine:'🎥'})[r[0]]||'⭐'}</span>${r[1]}${p.cast[r[0]]?`<em>✓ ${esc((gTal(p.cast[r[0]])||{}).n||'')}</em>`:''}</div><div class="ppl">${castList(r[0],p).map(t=>talRow(t,p.cast[r[0]]===t.id,'cast',p.ind).replace('data-a="cast"','data-a="cast" data-k="'+r[0]+'"')).join('')}${r[0]==='hero'||r[0]==='heroine'?`<button class="btn alt" data-a="wlaunch" data-v="${r[0]}">+ Launch a newcomer (${cr(.05*era())})</button>`:''}</div>`).join('')+
  `<div class="lbl">Multi-starrer (optional)</div><p class="sub" style="margin:0">More stars, more hype, more ego. Fees add up.</p>${multiPick(p)}`+
  `<div class="btns"><button class="btn alt" data-a="wback">← Back</button><button class="btn" data-a="wnext" ${ROLES.every(r=>p.cast[r])?'':'disabled'}>Next: budget →</button></div>`}
 else{const c=prodCost(p),tot=c.base+c.fees+c.mkt+c.terr+(c.ing||0),tt=p.alloc.reduce((a,b)=>a+b,0)||1;
  h+=`<div class="lbl">Budget</div><div class="chips">${TIER.map((t,i)=>`<button class="chip ${p.tier===i?'on':''} ${t.o>S.office?'lock':''}" ${t.o<=S.office?`data-a="w" data-k="tier" data-v="${i}"`:''}>${t.n}<small>${cr(t.c*era()*(p.ind==='hw'?2.5:1))} · ${t.wk} weeks${t.o>S.office?' · needs '+OFFICE[t.o].n:''}</small></button>`).join('')}</div>
  <div class="lbl">Where the money goes</div>${SL.map((n,i)=>`<div class="sl"><span>${n}</span><input type="range" min="0" max="100" value="${p.alloc[i]}" data-i="${i}" aria-label="${n}"><b id="al${i}">${Math.round(p.alloc[i]/tt*100)}%</b></div>`).join('')}
  <p class="sub">Each genre needs a different mix. A horror film needs scares and VFX, a romance needs great songs.</p>
  <div class="lbl">Marketing</div><div class="chips">${MKT.map((m,i)=>`<button class="chip ${p.mkt===i?'on':''}" data-a="w" data-k="mkt" data-v="${i}">${m.n}<small>${m.c?'+'+Math.round(m.c*100)+'% of budget':'free'}</small></button>`).join('')}</div>
  <div class="lbl">Release</div><div class="chips"><button class="chip ${!p.hold?'on':''}" data-a="w" data-k="hold" data-v="0">As soon as ready</button><button class="chip ${p.hold?'on':''}" data-a="w" data-k="hold" data-v="1">Hold for a festival<small>bigger crowds, rival clashes</small></button>${cine().br.length?`<button class="chip ${p.excl==='cin'?'on':''}" data-a="w" data-k="excl" data-v="cin">🎟️ Raja Cinemas only<small>${chainScreens()} screens · you keep the whole ticket · max ${cr(fullCapW()*.55)} a week</small></button>`:''}${p.excl==='cin'?`<p class="sub" style="margin:4px 0 0;color:var(--gd2)">Your ${chainScreens()} screens can sell at most ${cr(fullCapW()*.55)} of tickets a week, and reach about ${Math.round(exclFrac()*100)}% of a normal opening's crowd. Good for small and mid-budget films; a big-budget film needs a bigger chain.</p>`:''}${empL('ott')?`<button class="chip ${p.excl==='app'?'on':''}" data-a="w" data-k="excl" data-v="app">📱 Only on Raja Play<small>no box office · subscribers rush in</small></button>`:''}${empL('tv')?`<button class="chip ${p.excl==='tv'?'on':''}" data-a="w" data-k="excl" data-v="tv">📺 TV premiere on Raja TV<small>no box office · ratings jump</small></button>`:''}${S.yr>=2016?`<button class="chip ${p.dto?'on':''}" data-a="w" data-k="dto" data-v="${p.dto?0:1}">📺 Direct to streaming<small>no cinemas, a safe fixed price</small></button>`:''}${S.un.dept.includes('dub')&&p.ind!=='hw'?`<button class="chip ${p.pan?'on':''}" data-a="w" data-k="pan" data-v="${p.pan?0:1}">🇮🇳 Pan-India dubbed<small>${p.pan?'on':'off'} · marketing ×1.5</small></button>`:''}</div>
  <div class="lbl">${p.ind==='hw'?'Worldwide release':'Overseas release'}</div><div class="chips">${terrList(p).map(t=>{const ok=terrOK(t,p),on=(p.terr||[]).includes(t.id);return `<button class="chip ${on?'on':''} ${ok?'':'lock'}" ${ok?`data-a="w" data-k="terr" data-v="${t.id}"`:''}>${t.f} ${t.n}<small>${ok?fitLbl(p.gen?S.known['tt:'+t.id+':'+p.gen]:undefined)+' · +'+cr(terrCost(t,p)):'needs a Dubbing studio'}</small></button>`}).join('')}</div>
  <p class="sub">${p.ind==='hw'?'Your film opens in North America. Add more of the world, each with its own taste and release cost.':'Indians abroad love family films and romance. With a Dubbing studio you can try the rest of the world.'}</p>
  <div class="card" style="gap:2px"><div class="kv"><span>Production</span><b>${cr(c.base)}</b></div><div class="kv"><span>Star and crew fees</span><b>${cr(c.fees)}</b></div><div class="kv"><span>Marketing</span><b>${cr(c.mkt)}</b></div>${c.ing?`<div class="kv"><span>Special ingredients</span><b>${cr(c.ing)}</b></div>`:''}${c.terr?`<div class="kv"><span>Overseas release</span><b>${cr(c.terr)}</b></div>`:''}<div class="kv"><span><b style="color:var(--iv)">Total cost</b></span><b>${cr(tot)}</b></div><p class="sub">You pay half now and the rest on release day.</p></div>
  ${S.cash<tot*.5?(distOK(p)?`<div class="note y">You can't pay ${cr(tot*.5)} now, so a distributor will fund the whole film. In return you keep only 30% of ticket sales instead of 45%.</div>`:`<div class="note r">You need ${cr(tot*.5)} now but have ${cr(S.cash)}. Pick a smaller budget or cheaper stars. Distributors only fund shoestring and mid-budget films.</div>`):''}
  <div class="btns"><button class="btn alt" data-a="wback">Back</button><button class="btn" data-a="wstart" ${S.cash>=tot*.5||distOK(p)?'':'disabled'}>🎬 Start shooting</button></div>`}
 return h}
function shRel(s){const f=S.films.find(x=>x.id===s.id),b=buzz(f),tix=f.open*1e7/(25*era())*.2/1e5;
 if(f.excl==='app'||f.excl==='tv')return `<div class="mq"><div class="mqi"><small style="color:var(--mu)">${f.excl==='app'?'Exclusive on Raja Play':'World TV premiere on Raja TV'}</small><h2>${esc(f.title)}</h2><div style="width:120px">${poster(f)}</div><div class="stg"><small>${f.excl==='app'?'New subscribers expected':'Raja TV rating jumps to'}</small><div class="big">${f.excl==='app'?Math.round(f.exSubs)+' lakh':'TRP '+f.exTrp.toFixed(1)}</div><div>Critics give it <b>${f.crit}/10</b></div></div></div></div><div class="btns"><button class="btn" data-a="close">Continue</button></div>`;
 if(f.dto)return `<div class="mq"><div class="mqi"><small style="color:var(--mu)">Streaming premiere · ${gI(f.ind).n}</small><h2>${esc(f.title)}</h2><div style="width:120px">${poster(f)}</div><div class="stg"><small>Premieres on</small><b>${esc(f.dtoBy)}</b></div><div class="stg"><small>The platform paid</small><div class="big" data-to="${f.dtoPay}">₹0</div><div>Critics give it <b>${f.crit}/10</b></div></div></div></div><div class="btns"><button class="btn alt" data-a="skip">Skip</button><button class="btn" data-a="close">Continue</button></div>`;
 const mg=mgOffer(f);
 return `<div class="mq"><div class="mqi"><small style="color:var(--mu)">${f.fest?f.fest+' release':'Friday release'} · ${gI(f.ind).n}</small><h2>${esc(f.title)}</h2><div style="width:120px">${poster(f)}</div>
 <div class="stg"><small>Advance booking</small><b>${tix>=100?Math.round(tix/100)+' crore':tix>=1?tix.toFixed(1)+' lakh':Math.round(tix*100)+' thousand'} tickets sold</b></div>
 <div class="stg"><small>Opening day</small><div class="big sm" data-to="${f.open*.21}">₹0</div></div>
 <div class="stg"><small>Opening weekend</small><div class="big sm" data-to="${f.open*.56}">₹0</div></div>
 <div class="stg"><small>First week</small><div class="big" data-to="${f.open}">₹0</div><div>Critics give it <b>${f.crit}/10</b></div><div class="tag ${b>=3?'g':b<=1?'r':'y'}">Trade buzz: heading for ${VERD[b].toLowerCase()}</div>${f.excl==='cin'?`<div class="tag y">Exclusive in Raja Cinemas · ${chainScreens()} screens</div>`:''}${f.terr?`<div class="tag">${f.ind==='hw'?'Released in '+f.terr.filter(x=>!x.ban).length+' regions':'Also releasing overseas'}${f.terr.some(x=>x.ban)?' · blocked in China':''}</div>`:''}${f.clash?`<div class="note ${f.clashWon?'':'r'}">${f.clashWon?'⚔️ You won the box-office clash with '+esc(f.clash)+'!':f.clashWon===false?'⚔️ You lost the box-office clash with '+esc(f.clash)+'.':'Box office clash with '+esc(f.clash)+'.'}</div>`:''}</div></div></div>
 ${mg&&!f.dist?`<div class="card stg" style="align-items:stretch">${f.mgDec?`<div class="note">${f.mg?'Deal done. The distributor pays '+cr(f.mg)+' and keeps all ticket sales.':'You keep the risk, and all the upside.'}</div>`:`<b>A distributor makes an offer</b><p class="sub" style="margin:0">They will pay you ${cr(mg)} now for your whole share of ticket sales. Safe money, but you lose the upside if the film keeps running.</p><div class="btns"><button class="btn rn" data-a="mg" data-v="1">Take ${cr(mg)}</button><button class="btn alt" data-a="mg" data-v="0">Keep the risk</button></div>`}</div>`:''}
 <div class="btns"><button class="btn alt" data-a="skip">Skip</button><button class="btn" data-a="close">Watch the collections</button></div>`}
function shFinal(s){const f=S.films.find(x=>x.id===s.id),fb=f.fb,mx=Math.max(1,...f.weeks),i=gI(f.ind),g=gG(f.gen),t=gT(f.top),done=f.final;
 const lines=[`${i.n} audiences ${fb.ig>=2?'love':fb.ig===1?'like':fb.ig===0?'are lukewarm about':'dislike'} ${g.n.toLowerCase()} films.`,`${t.n} ${fb.tg>=2?'is a perfect story for':fb.tg===1?'works well for':fb.tg===0?'is an ordinary story for':'is a strange story for'} a ${g.n.toLowerCase()} film.`,
  fb.mix.s>=.8?'Great balance of story, action, songs and VFX.':`Audiences wanted ${fb.mix.worst<0?'more':'less'} ${SL[fb.mix.wi].toLowerCase()}.`];
 if(fb.trend>0)lines.push('It rode this year\'s '+g.n.toLowerCase()+' wave.');if(fb.trend<0)lines.push('Audiences were tired of '+g.n.toLowerCase()+' this year.');if(fb.fat<0)lines.push('Too similar to your recent films. Audiences felt they had seen it before.');
 return `<div class="row"><h2 style="flex:1">${esc(f.title)}</h2>${s.k==='film'?'<button class="btn alt" data-a="close">✕</button>':''}</div>
 ${done?`<div class="mq"><div class="mqi"><small style="color:var(--mu)">Final verdict</small><div class="vd v${f.v}">${VERD[f.v]}</div><div class="${s.k==='final'?'stg':''}"><div class="big" style="font-size:26px" ${s.k==='final'?`data-to="${f.gross}"`:''}>${s.k==='final'?'₹0':cr(f.gross)}</div></div><small style="color:var(--mu)">${f.excl==='app'?'exclusive on Raja Play':f.excl==='tv'?'TV premiere on Raja TV':f.excl==='cin'?'only in Raja Cinemas, '+f.weeks.length+' weeks':f.dto?'streaming premiere on '+esc(f.dtoBy):'lifetime box office in '+f.weeks.length+' weeks'}</small></div></div>`:`<div class="note">Still in cinemas. Collected ${cr(f.weeks.slice(0,f.wi).reduce((a,b)=>a+b,0))} so far.</div>`}
 <div class="wk">${f.weeks.slice(0,done?99:f.wi).map(w=>`<i style="height:${w/mx*100}%"></i>`).join('')}</div>
 <div class="card" style="gap:2px"><div class="kv"><span>Total cost</span><b>${cr(f.cost)}</b></div>${f.excl==='app'?`<div class="kv"><span>New subscribers expected</span><b>${Math.round(f.exSubs)} lakh</b></div>`:f.excl==='tv'?`<div class="kv"><span>Raja TV rating after premiere</span><b>TRP ${f.exTrp.toFixed(1)}</b></div>`:f.excl==='cin'?`<div class="kv"><span>Tickets (100% yours, no distributor)</span><b>${cr(done?f.gross:f.weeks.slice(0,f.wi).reduce((a,b)=>a+b,0))}</b></div><div class="kv"><span>Popcorn and food extra (30%)</span><b>${cr((done?f.gross:f.weeks.slice(0,f.wi).reduce((a,b)=>a+b,0))*.3)}</b></div>`:f.dto?`<div class="kv"><span>Paid by ${esc(f.dtoBy)}</span><b>${cr(f.dtoPay)}</b></div>`:f.mg?`<div class="kv"><span>Distributor guarantee</span><b>${cr(f.mg)}</b></div>`:`<div class="kv"><span>Your share of tickets (${f.dist?30:45}%)</span><b>${cr((done?f.gross:f.weeks.slice(0,f.wi).reduce((a,b)=>a+b,0))*(f.dist?.3:.45))}</b></div>`}${f.ott?`<div class="kv"><span>OTT deal with ${esc(f.ottBy)}</span><b>${cr(f.ott)}</b></div>`:''}${f.cinB?`<div class="kv"><span>Raja Cinemas bonus</span><b>${cr(f.cinB)}</b></div>`:''}<div class="kv"><span>Music, TV and OTT rights</span><b>${cr(f.rights)}</b></div>${f.satBy?`<div class="kv"><span>TV rights</span><b>${tvrTxt(f)}</b></div>`:''}${done&&empL('tv')?`<div class="kv"><span>Shown on Raja TV</span><b>${(f.tvA||[]).length} times</b></div>${s.k==='film'?(!tvFree(f)?`<button class="btn alt" data-a="tvbuy" data-v="${f.id}">Buy back TV rights · ${cr(tvBackCost(f))}</button>`:f.tvL&&aw()-f.tvL<8?`<p class="sub">Shown recently. Ready again in ${8-(aw()-f.tvL)} weeks.</p>`:`<button class="btn" data-a="tvair" data-v="${f.id}">📺 Show on Raja TV · TRP +${tvJump(f).toFixed(1)}</button>`):''}`:''}${f.tax?`<div class="kv"><span>Tax on profit (25%)</span><b class="neg">−${cr(f.tax)}</b></div>`:''}${done?`<div class="kv"><span>Return on cost</span><b class="${f.roi>=1?'pos':'neg'}">${f.roi.toFixed(2)}×</b></div>`:''}<div class="kv"><span>Critics</span><b>${f.crit}/10</b></div><div class="kv"><span>Cast</span><b>${[f.castN.hero,f.castN.hero2,f.castN.heroine,f.castN.heroine2].filter(Boolean).map(esc).join(', ')}</b></div><div class="kv"><span>Director</span><b>${esc(f.castN.dir)}</b></div>${f.castN.writer?`<div class="kv"><span>Writer</span><b>${esc(f.castN.writer)}</b></div><div class="kv"><span>Cinematographer</span><b>${esc(f.castN.cine)}</b></div>`:''}</div>
 ${f.terr?`<div class="card"><h3>Where the money came from</h3>${f.terr.map(x=>{const tr=gTr(x.id),g=(done?f.gross:f.weeks.slice(0,f.wi).reduce((a,b)=>a+b,0))*x.m/f.Mt,share=x.m/f.Mt*100;return `<div style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 8px;font-size:14px"><span>${x.id==='home'?(f.ind==='hw'?'🇺🇸 North America':'🏠 '+gI(f.ind).n)+' (home)':tr.f+' '+tr.n}</span><b>${x.ban?'<span class="neg">Blocked</span>':cr(g)}</b><div class="bar" style="grid-column:1/-1;height:6px"><i style="width:${share}%"></i></div></div>`}).join('')}${f.terr.filter(x=>x.id!=='home'&&!x.ban).map(x=>`<p class="sub" style="color:var(--iv)">• ${gTr(x.id).n}: ${x.fit>=2?'loved it':x.fit===1?'liked it':x.fit===0?'gave it a normal response':'did not care for '+gG(f.gen).n.toLowerCase()}.</p>`).join('')}</div>`:''}
 <div class="card"><h3>What the audience said</h3>${lines.concat(f.mfb||[]).map(l=>`<p class="sub" style="color:var(--iv)">• ${l}</p>`).join('')}</div>
 ${f.grow&&f.grow.length?`<div class="card" style="gap:3px"><h3>Skills improved</h3>${f.grow.map(g=>`<div class="kv"><span>${esc(g.n)} (${ROLE_N[g.r].toLowerCase()})</span><b class="pos">${g.from} → ${g.to}</b></div>`).join('')}</div>`:''}
 ${done&&s.k==='final'?`<div class="note g">+${f.rpG} research points${f.disc?' (including new discoveries)':''} · +${fansTxt(f.fans)} fans${S.streak>1?' · 🔥 '+S.streak+' hits in a row':''}</div>`:''}
 <div class="btns">${done&&f.v>=3?`<button class="btn alt" data-a="share" data-v="${f.id}">📤 Share</button>`:''}${done&&f.v>=((f.part||1)>1?3:4)&&!f.seq&&slots()>S.prods.length?`<button class="btn rn" data-a="sequel" data-v="${f.id}">Make Part ${(f.part||1)+1}</button>`:''}<button class="btn" data-a="close">${s.k==='final'?'Back to the studio':'Close'}</button></div>`}
function shEv(s){const p=S.prods.find(x=>x.id===s.id);if(!p)return `<button class="btn" data-a="close">OK</button>`;const e=(s.m?MEVTS:EVTS)[s.e];
 if(s.res)return `<h2>${e.t}</h2><div class="note">${esc(s.res)}</div><button class="btn" data-a="close">Back to shooting</button>`;
 return `<small class="sub">On the sets of ${esc(p.title)}</small><h2>${e.t}</h2><p>${esc(e.d(p))}</p><div class="btns">${e.o.map((o,i)=>`<button class="btn ${i?'alt':''}" data-a="evc" data-v="${i}">${o[0]}</button>`).join('')}</div>`}
function shYear(s){const d=s.d;return `<h2>${d.y} in review</h2><div class="mq"><div class="mqi"><small style="color:var(--mu)">Your rank among studios</small><div class="big">#${d.rank}</div><div>${d.films} film${d.films===1?'':'s'} released · ${cr(d.bo)} box office</div></div></div>
 <div class="card"><h3>Awards night</h3>${d.aw.length?d.aw.map(a=>`<div class="note y"><span class="trophy">🏆</span> ${esc(a)}</div>`).join(''):'<p class="sub">No awards this year. A film with critics above 8 can win Best Film.</p>'}</div>
 <div class="card"><h3>Your targets</h3>${d.res.map(r=>`<div class="goal ${r.ok?'ok':''}"><i>${r.ok?'✓':'✗'}</i>${r.txt}</div>`).join('')}<p class="sub">Rewards: +${d.gotRp} research points, +${cr(d.gotCash)} cash${d.all?', +3 fame for hitting all three':''}.</p></div>${d.emp?`<div class="note g">Your empire earned ${cr(d.emp)} this year.</div>`:''}
 <div class="card"><h3>Box office table</h3><table>${d.tab.map((x,i)=>`<tr class="${x.me?'me':''}"><td>#${i+1}</td><td>${esc(x.n)}</td><td>${cr(x.bo)}</td></tr>`).join('')}</table></div><button class="btn" data-a="close">Start ${d.y+1}</button>`}
function shBust(){return `<h2>Your studio is bankrupt</h2><p>The bank has seized your office. But every great producer has a comeback story.</p><div class="card" style="gap:2px"><div class="kv"><span>Films made</span><b>${S.films.length}</b></div><div class="kv"><span>Total box office</span><b>${cr(S.totBO)}</b></div><div class="kv"><span>Years in business</span><b>${S.yr-1995}</b></div></div><button class="btn" data-a="restart2">Start again</button>`}
function shReset(){return `<div class="row"><h2 style="flex:1">Start a new game?</h2><button class="btn alt" data-a="close">✕</button></div>
 <div class="note r">This erases ${esc(S.name)} for good: ${S.films.length} film${S.films.length===1?'':'s'}, ${cr(Math.max(0,S.cash))} cash and everything you have built. You will start again in 1995 with ₹60 lakh.</div>
 <div class="lbl">Name your new studio</div><input type="text" id="rname" maxlength="24" value="Raja Films">
 <div class="btns"><button class="btn alt" data-a="close">Keep playing</button><button class="btn rn" data-a="resetgo">Yes, start over</button></div>`}
function shMenu(){return `<div class="row"><h2 style="flex:1">Studio</h2><button class="btn alt" data-a="close">✕</button></div><div class="lbl">Studio name</div><input type="text" id="sname" maxlength="24" value="${esc(S.name)}"><button class="btn" data-a="rename">Save name</button>
 <div class="card"><h3>How to play</h3><p class="sub">1. Make a film: choose an industry, genre and story, cast stars, set the budget mix.<br>2. Watch it shoot, handle drama on set, then release it on a Friday or a festival.<br>3. Learn from the verdict. Each film tells you what audiences liked.<br>4. Spend research points on new genres, cities and departments. Move to bigger studios.<br>5. Beat every rival studio, then conquer Hollywood.</p></div>
 ${verCard()}${privCard()}<div class="card"><div class="row"><div style="flex:1"><b>Sound effects</b><br><small class="sub">Fanfares, drumrolls and cash registers.</small></div><button class="btn ${S.mute?'alt':''}" data-a="mute">${S.mute?'Off':'On'}</button></div></div>
 <div class="card"><div class="row"><div style="flex:1"><b>Handle promotions automatically</b><br><small class="sub">First look, teaser and trailer choices are made for you. Fewer pop-ups.</small></div><button class="btn ${S.autoPromo?'':'alt'}" data-a="autop">${S.autoPromo?'On':'Off'}</button></div></div>
 <button class="btn alt" data-a="reset" style="color:var(--bad)">🔄 Restart the game</button>`}

/* ================= INPUT ================= */
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||el.disabled)return;const a=el.dataset.a,v=el.dataset.v,k=el.dataset.k,s=UI.sheet;
 if(a==='spd')setSpd(+v);
 else if(a==='tab'){UI.tab=v;render();scrollTo(0,0)}
 else if(a==='menu'){UI.rconf=0;UI.sheet={k:'menu'};renderSheet()}
 else if(a==='close')closeSheet();
 else if(a==='new'){UI.sheet={k:'new',st:0,p:newP()};renderSheet()}
 else if(a==='dice'){const p=s.p;const tg=p.gen||pick(S.un.gen.filter(g=>TW[g]));let t,n=0;do{t=pick(TW[tg])+(R()<.25?' '+pick(['Returns','Express','No. 1','Raja','Forever']):'');n++}while(S.films.some(f=>f.title===t)&&n<20);p.title=t;renderSheet()}
 else if(a==='w'){const p=s.p;rdTitle();if(k==='ind'){p.ind=v;p.cast={};p.terr=[]}else if(k==='dto'){p.dto=+v;if(p.dto){p.hold=0;p.pan=0;p.terr=[];p.excl=null}}else if(k==='excl'){p.excl=p.excl===v?null:v;if(p.excl){p.dto=0;p.pan=0;p.terr=[];if(p.excl!=='cin')p.tvOwn=0;if(p.excl!=='cin')p.hold=0}}else if(k==='tvOwn'){p.tvOwn=+v}else if(k==='gen2'){p.gen2=v||null}else if(k==='ing'){p.ing=p.ing||[];if(p.ing.includes(v))p.ing=p.ing.filter(x=>x!==v);else if(p.ing.length<3)p.ing=p.ing.concat(v)}else if(k==='gen'){p.gen=v;if(p.gen2===v)p.gen2=null}else if(k==='terr'){p.dto=0;p.excl=null;p.terr=p.terr||[];p.terr=p.terr.includes(v)?p.terr.filter(x=>x!==v):p.terr.concat(v)}else if(k==='tier'||k==='mkt'||k==='hold'||k==='pan'){p[k]=+v;if(k!=='tier'&&k!=='mkt'&&+v){p.dto=0;if(k==='pan'||p.excl!=='cin')p.excl=null}}else p[k]=v;renderSheet()}
 else if(a==='wnext'){rdTitle();s.st++;renderSheet()}
 else if(a==='wback'){s.st--;renderSheet()}
 else if(a==='cast'){const p=s.p;CROLES.forEach(r=>{if(r!==k&&p.cast[r]===v)delete p.cast[r]});p.cast[k]=v;renderSheet()}
 else if(a==='wx'){s.p.xs=s.p.xs||{};s.p.xs[v]=1;renderSheet()}
 else if(a==='wxno'){delete s.p.cast[v];if(s.p.xs)delete s.p.xs[v];renderSheet()}
 else if(a==='ctake'){UI.sheet={k:'ctr',id:v};renderSheet()}
 else if(a==='ccast'){s.cast=s.cast||{};Object.keys(s.cast).forEach(r=>{if(r!==k&&s.cast[r]===v)delete s.cast[r]});s.cast[k]=v;renderSheet()}
 else if(a==='cstart'){const o=ctr().offers.find(x=>x.id===s.id);if(o){ctrStart(o,s.cast);UI.sheet=null;$('sheet').innerHTML='';if(!S.spd)setSpd(1);render();toast('Contract signed. Lights, camera, action!')}}
 else if(a==='cev'){cevAct(s,v==='1');renderSheet()}
 else if(a==='wlaunch'){const t=launchNew(v,s.p.ind);if(t)s.p.cast[v]=t.id;renderSheet();render()}
 else if(a==='wstart'){const p=s.p;p.title=p.title.trim();startFilm(p);UI.sheet=null;$('sheet').innerHTML='';if(!S.spd)setSpd(1);save();render();toast('Lights, camera, action!')}
 else if(a==='evc'){const p=S.prods.find(x=>x.id===s.id),r=(s.m?MEVTS:EVTS)[s.e].o[+v][1](p);s.res=r;save();renderSheet()}
 else if(a==='film'){UI.sheet={k:'film',id:v};renderSheet()}
 else if(a==='sequel'){const f=S.films.find(x=>x.id===v);f.seq=1;const p=newP();Object.assign(p,{title:f.title.replace(/ \d+$/,'')+' '+((+(f.title.match(/ (\d+)$/)||[0,1])[1])+1),ind:f.ind,gen:f.gen,top:f.top,seq:1,fr:f.fr||f.id,part:(f.part||1)+1,parentV:f.v,cast:{},tier:f.tier,gen2:f.gen2||null,tone:f.tone||'bal',cert:f.cert||'UA',ing:(f.ing||[]).slice()});ROLES.forEach(r=>{const t=gTal(f.cast[r]);if(t&&!t.busy)p.cast[r]=t.id});UI.sheet={k:'new',st:0,p};renderSheet()}
 else if(a==='buy'){buy(k,v)}
 else if(a==='promo'){const p=S.prods.find(x=>x.id===s.id);if(p){s.res=promoRes(p,s.st,+v);save()}renderSheet()}
 else if(a==='skip')skipReveal();
 else if(a==='poach'){poachAct(s,v==='1');renderSheet();render()}
 else if(a==='iev'){s.res=IEV[s.e].o[+v][1]();save();renderSheet();render()}
 else if(a==='ottmore'){ottMore(s);renderSheet()}
 else if(a==='ottok'){ottAccept(s);renderSheet();render()}
 else if(a==='emp')buyEmp(v);
 else if(a==='mg'){const f=S.films.find(x=>x.id===s.id);if(v==='1')mgTake(f);f.mgDec=1;renderSheet();render()}
 else if(a==='ask'){askAct(s,v==='1');renderSheet();render()}
 else if(a==='cbr'){UI.sheet={k:'cbr'};renderSheet()}
 else if(a==='creg'){s.reg=v;renderSheet()}
 else if(a==='ctab'){s.tab=+v;renderSheet()}
 else if(a==='etab'){UI.et=v;UI.chSel=null;render();scrollTo(0,0)}
 else if(a==='chk'){UI.ch=v;UI.chSel=null;render()}
 else if(a==='chr'){UI.chR=+v;UI.chSel=null;render()}
 else if(a==='chsel'){UI.chSel=+v;render()}
 else if(a==='pyr'){UI.py=+v;render()}
 else if(a==='tvrs'){tvrSell(s);closeSheet()}
 else if(a==='tvrk'){tvrKeep(s);closeSheet()}
 else if(a==='tvrw'){tvrWait(s);closeSheet()}
 else if(a==='tvauto'){tvc().auto=+v;save();render()}
 else if(a==='tvage'){tvc().autoAge=+v;save();render()}
 else if(a==='tvkeep'){tvc().keepP=+v;save();render()}
 else if(a==='spon'){sponGo()}
 else if(a==='gpick'){gpick(s)}
 else if(a==='share'){shareFilm(v)}
 else if(a==='mixall'){UI.mixAll=!UI.mixAll;renderSheet()}
 else if(a==='clfight'){clashDo(s,1);closeSheet()}
 else if(a==='cldodge'){clashDo(s,0);closeSheet()}
 else if(a==='goff'){S.guideOff=1;save();renderSheet()}
 else if(a==='fmore'){UI.fN=(UI.fN||20)+20;render()}
 else if(a==='sponx'){sponSkip()}
 else if(a==='sponsw'){S.noSpon=!S.noSpon;save();toast(S.noSpon?'Sponsor offers switched off.':'Sponsor offers switched on.');renderSheet();render()}
 else if(a==='dask'){dealAsk();render()}
 else if(a==='dacc'){dealAccept(v);render()}
 else if(a==='ddec'){dealDecline(v);render()}
 else if(a==='dcan'){dealCancel(v);render()}
 else if(a==='adpriv'){try{RajaAds.privacyOptions()}catch(e){}}
 else if(a==='tvlib'){UI.sheet={k:'tvlib'};renderSheet()}
 else if(a==='tvair'){tvAir(v);render();renderSheet()}
 else if(a==='tvbuy'){tvBuy(v);render();renderSheet()}
 else if(a==='tvf'){s.only=+v;renderSheet()}
 else if(a==='tvmore'){s.n=(s.n||25)+25;renderSheet()}
 else if(a==='filmtv'){UI.sheet={k:'tvlib',only:0};renderSheet()}
 else if(a==='cci'){s.ci=v||null;renderSheet()}
 else if(a==='ctowns'){buyTowns(v);render()}
 else if(a==='csc'){s.sc=+v;renderSheet()}
 else if(a==='copen'){openBranch(v,s.sc||8);closeSheet()}
 else if(a==='bdet'){UI.sheet={k:'bdet',id:v};renderSheet()}
 else if(a==='bpol'){const b=cine().br.find(x=>x.id===s.id);b.pol=+v;save();renderSheet();render()}
 else if(a==='bren'){const b=cine().br.find(x=>x.id===s.id),c=buildCost(gCity(b.c),b.sc)*.3;if(S.cash<c)return toast('You need '+cr(c)+'.');S.cash-=c;led('invC',-c);b.ren=S.yr;b.paid=(b.paid||0)+c;toast('Renovated! Fresh seats, fresh crowds.');save();renderSheet();render()}
 else if(a==='badd'){const b=cine().br.find(x=>x.id===s.id),c=buildCost(gCity(b.c),4);if(S.cash<c)return toast('You need '+cr(c)+'.');S.cash-=c;led('invC',-c);b.sc+=4;b.paid=(b.paid||0)+c;save();renderSheet();render()}
 else if(a==='bsell'){const b=cine().br.find(x=>x.id===s.id),sv=(b.paid||0)*Math.max(.3,1-(S.yr-b.yr)*.04)*.6;S.cash+=sv;led('invC',sv);cine().br=cine().br.filter(x=>x!==b);news('Raja Cinemas '+gCity(b.c).n+' is sold for '+cr(sv)+'.');closeSheet()}
 else if(a==='fnb'){const c=.4*era()*cine().br.length;if(S.cash<c)return toast('You need '+cr(c)+'.');S.cash-=c;led('invC',-c);cine().fnb=1;toast('Food courts open. Popcorn money up 30%.');save();render()}
 else if(a==='aprice'){appx().pi=+v;save();render()}
 else if(a==='perm'){permAct(s,v==='1');renderSheet();render()}
 else if(a==='train'){const t=gTal(k);trainStart(t,v);renderSheet();render()}
 else if(a==='ottown'){const f=S.films.find(x=>x.id===s.id);const sub=appBoost(f.Q,.5,.45);f.ottPend=0;f.ottBy='Raja Play';s.done={own:1,subs:sub};save();renderSheet()}
 else if(a==='prof'){UI.sheet={k:'prof',id:v};renderSheet()}
 else if(a==='sign'){UI.sheet={k:'sign',id:v};renderSheet()}
 else if(a==='signgo'){const t=gTal(s.id);if(signStar(t,+v)){UI.sheet={k:'prof',id:t.id};renderSheet();render();toast(t.n+' is now on your roster!')}}
 else if(a==='fire'){UI.sheet={k:'fire',id:v};renderSheet()}
 else if(a==='firego'){const t=gTal(s.id);s.res=fireStar(t);renderSheet();render()}
 else if(a==='renew'){renewAct(s,v==='1');renderSheet();render()}
 else if(a==='reset'){UI.sheet={k:'reset'};renderSheet()}
 else if(a==='resetgo'){const n=($('rname')&&$('rname').value.trim())||'Raja Films';localStorage.removeItem('bor1');localStorage.removeItem('bor1_prev');fresh();S.name=n;UI.queue=[];UI.sheet=null;$('sheet').innerHTML='';UI.tab='studio';setSpd(0);save();render();scrollTo(0,0);toast('A new journey begins. Good luck, '+n+'!')}
 else if(a==='mute'){S.mute=S.mute?0:1;save();renderSheet()}
 else if(a==='autop'){S.autoPromo=S.autoPromo?0:1;save();renderSheet()}
 else if(a==='sind'){UI.sind=v;render()}
 else if(a==='launch'){launchNew(v,UI.sind);save();render()}
 else if(a==='rename'){const n=$('sname').value.trim();if(n){S.name=n;save();closeSheet()}}
 else if(a==='restart'){if(!UI.rconf){UI.rconf=1;renderSheet()}else{localStorage.removeItem('bor1');localStorage.removeItem('bor1_prev');fresh();UI.sheet=null;$('sheet').innerHTML='';UI.queue=[];setSpd(0);save();render()}}
 else if(a==='restart2'){localStorage.removeItem('bor1');localStorage.removeItem('bor1_prev');fresh();UI.sheet=null;$('sheet').innerHTML='';UI.queue=[];setSpd(0);save();render()}
});
function rdTitle(){const i=$('ttl');if(i&&UI.sheet&&UI.sheet.p)UI.sheet.p.title=i.value}
document.addEventListener('input',e=>{const t=e.target;if(t.id==='csearch'&&UI.sheet&&UI.sheet.k==='cbr'){UI.sheet.q=t.value;const l=$('clist');if(l)l.innerHTML=cityRows(cbrList(UI.sheet),UI.sheet.sc);return}if(t.id==='ttl'){UI.sheet.p.title=t.value;const b=document.querySelector('[data-a=wnext]');const p=UI.sheet.p;if(b)b.disabled=!(p.title.trim()&&p.gen&&p.top)}
 else if(t.dataset.i!=null&&UI.sheet&&UI.sheet.p){const p=UI.sheet.p;p.alloc[+t.dataset.i]=+t.value;const tt=p.alloc.reduce((a,b)=>a+b,0)||1;p.alloc.forEach((v,i)=>{const l=$('al'+i);if(l)l.textContent=Math.round(v/tt*100)+'%'})}});
document.addEventListener('visibilitychange',()=>{if(document.hidden){save();if(S&&S.spd){UI.wasSpd=S.spd;setSpd(0)}}});

addEventListener('pagehide',()=>{try{save()}catch(e){}});document.addEventListener('freeze',()=>{try{save()}catch(e){}});
/* ================= START ================= */
if(!load())fresh();S.spd=0;render();nextSheet();showTitle();
</script>
</body>
</html>
