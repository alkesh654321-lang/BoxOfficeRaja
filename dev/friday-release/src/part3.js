
/* ================= TIME ================= */
UI.queue=[];
const slots=()=>S.office>=3?3:S.office>=2?2:1;
const nextFest=()=>{const f=FEST.find(x=>x[0]>=S.wk)||FEST[0];return {n:f[1],in:(f[0]-S.wk+52)%52}};
function tick(){if(UI.sheet||S.over)return;
 S.wk++;if(S.wk>52){yearEnd();return}
 S.cash-=OFFICE[S.office].up*era();led('office',-OFFICE[S.office].up*era());
 if(S.cash<0){led('int',S.cash*.004);S.cash*=1.004;const lim=-(1.5+S.fame*.25)*era()*(1+S.office);if(S.cash<lim){S.over=1;UI.queue.push({k:'bust'})}else if(!S.warned){S.warned=1;news('Your account is overdrawn. The bank charges interest every week. Release a film soon!')}}else S.warned=0;
 [...S.prods].forEach(p=>{p.done=Math.min(p.done+1,p.wks);
  if(!p.pr)p.pr={};[['fl',.3],['te',.62],['tr',.85]].forEach(([k,th])=>{if(!p.pr[k]&&p.done>=Math.max(1,Math.round(p.wks*th))&&p.done<p.wks){p.pr[k]=1;if(S.autoPromo)autoPromo(p,k);else UI.queue.push({k:'promo',id:p.id,st:k})}});
  if(!p.ev&&p.done>=Math.round(p.wks*.45)){p.ev=1;if(R()<.55){if(isMulti(p)&&R()<.5){UI.queue.push({k:'ev',id:p.id,e:Math.floor(R()*MEVTS.length),m:1})}else{const e=p.cert==='A'&&R()<.5?4:Math.floor(R()*EVTS.length);UI.queue.push({k:'ev',id:p.id,e})}}}
  if(p.done>=p.wks){if(p.hold&&!FEST.some(f=>f[0]===S.wk)){p.waiting=1;return}if(clashGate(p))return;const f=release(p);UI.queue.push({k:'rel',id:f.id});if(f.satOff)UI.queue.push({k:'tvr',id:f.id})}});
 [...S.runs].forEach(r=>{const f=S.films.find(x=>x.id===r.id);if(r.i<f.weeks.length){const g=f.weeks[r.i];const sh=g*(f.excl==='cin'?1.3:f.dist===2?0:f.dist?.3:.45);S.cash+=sh;led('bo',sh);S.totBO+=g;S.yr0.bo+=g;if(f.ind!=='hw')S.yr0.boIn=(S.yr0.boIn||0)+g;else S.yr0.boW=(S.yr0.boW||0)+g;r.i++;f.wi=r.i}if(r.i>=f.weeks.length){S.runs=S.runs.filter(x=>x!==r);finishRun(f)}});
 S.rivals.forEach(v=>{v.yrBO+=v.str*era()*rnd(.4,1.6)*(1+(S.yr-1995)*.03)});
 bizTick();dealTick();tvAuto();sponWatch();rosterTick();ctrTick();rivalWeek();maybeIndEvent();achCheck();
 const fe=FEST.find(f=>f[0]===S.wk);if(fe)news(fe[1]+' week! Cinemas are packed. '+pick(S.rivals).n+' has a big release out.');
 else if(R()<.05){const rv=pick(S.rivals),st=pick(S.tal.filter(t=>t.role==='hero'&&t.sp>5&&!t.busy)||[]);if(st)news(rv.n+' signs '+st.n+' for its next film.')}
 {const nl=studioLvl();if(nl>(S.lvl||1)){S.lvl=nl;UI.queue.push({k:'lvl',l:nl});news(S.name+' is now a '+LVL[nl-1].toLowerCase()+'!')}}
 if(S.wk===27)news('Half the year is gone. Check your yearly targets on the Studio tab.');
 nextSheet();if(S.wk%4===0||UI.sheet||UI.queue.length)save();render()}
function yearEnd(){const y=S.yr,mine=S.yr0.bo,tab=S.rivals.map(v=>({n:v.n,bo:v.yrBO})).concat([{n:S.name,bo:mine,me:1}]).sort((a,b)=>b.bo-a.bo),rank=tab.findIndex(x=>x.me)+1;
 const AN=awardsNight(y),aw=AN.cats.filter(c=>c.mine).map(c=>c.cat+': '+c.win);UI.queue.push({k:'awards',d:AN});

 const res=S.goals.map(g=>{const ok=g.k==='rel'?S.yr0.films>=g.v:g.k==='hit'?S.yr0.hits>=1:g.k==='bo'?S.yr0.bo>=g.v:g.k==='crit'?S.yr0.bestQ>=8:g.k==='ng'?!!S.yr0.newGen:!!S.yr0.newInd;return {txt:g.txt,ok}});
 let gotRp=0,gotCash=0;res.forEach(r=>{if(r.ok){gotRp+=6;gotCash+=.4*era()}});const all=res.every(r=>r.ok);if(all)S.fame=clamp(S.fame+3,0,100);S.rp+=gotRp;S.cash+=gotCash;led('prize',gotCash);
 if(rank===1&&!S.seen['r1']){S.seen['r1']=1}
 S.fame=Math.max(0,S.fame-Math.max(0,S.fame-25)*.1);const empInc=empYear();UI.queue.push({k:'year',d:{y,tab,rank,aw,res,all,gotRp,gotCash,films:S.yr0.films,bo:mine,emp:empInc+(S.lib||0)}});
 if(S.lib){S.cash+=S.lib;led('lib',S.lib);}ledClose();if(S.lib){news('Your film library earned '+cr(S.lib)+' from TV and streaming this year.')}
 // new year
 S.yr++;S.wk=1;S.rivals.forEach(v=>{v.tot+=v.yrBO;v.last=v.yrBO;if(mine>v.yrBO)v.str*=1+Math.min(.35,(mine/v.yrBO-1)*.12)*(.6+R()*.8);v.yrBO=0});S.lastIn=S.yr0.boIn||0;S.lastW=S.yr0.boW||0;S.yr0={bo:0,films:0,hits:0,bestQ:0,best:null,newGen:0,newInd:0};
 S.tal.forEach(t=>{const age=S.yr-t.born;if(age>(t.role==='heroine'?44:t.role==='hero'?52:70))t.sp=+Math.max(.5,t.sp-.4).toFixed(1);else if(!t.own)t.sp=+clamp(t.sp+rnd(-.25,.3),.5,10).toFixed(1)});
 S.tal=S.tal.filter(t=>t.busy||S.yr-t.born<(t.role==='dir'||t.role==='music'?78:66));
 S.un.ind.forEach(i=>{['dir','music','writer','cine'].forEach(r=>{if(!S.tal.some(t=>t.ind===i&&t.role===r&&t.sp<3.5))S.tal.push(mkTal(r,i,rnd(1,3)))});S.tal.push(mkTal('hero',i,rnd(1,3.5),S.yr-rnd(20,25)|0));S.tal.push(mkTal('heroine',i,rnd(1,3.5),S.yr-rnd(19,24)|0));if(R()<.4)S.tal.push(mkTal('dir',i,rnd(1,3),S.yr-rnd(28,38)|0))});
 v3Year();rosterYear();newTrend();newGoals();eraNews();nextSheet();save();render()}
function eraNews(){const m={1997:'The first multiplexes open. Tickets get pricier and box office grows.',2001:'Multiplexes spread across cities.',2003:'TV channels start buying satellite rights. Every film now earns extra money from TV.',2008:'Digital projection arrives. Films can release in more screens at once. You can now build a Dubbing studio.',2010:'Social media marketing takes off. Songs go viral overnight.',2015:'The pan-India era begins: big stars now draw crowds across languages.',2016:'Streaming platforms (OTT) arrive. Every film now earns OTT rights money.',2020:'Cinemas shut for months in a health crisis, then reopen with fans hungry for big films.',2028:'AI-assisted VFX makes spectacle cheaper.',2035:'Virtual-reality cinemas open in metros.'};if(m[S.yr])news(m[S.yr])}
// info-only pop-ups that arrive together are bundled into one Trade Paper page
const INFO_K=['disc'];
function nextSheet(){if(UI.sheet||!UI.queue.length)return;const info=UI.queue.filter(q=>INFO_K.includes(q.k));if(info.length>1){UI.queue=UI.queue.filter(q=>!INFO_K.includes(q.k));UI.queue.unshift({k:'paper',items:info,wk:S.wk,yr:S.yr})}UI.sheet=UI.queue.shift();renderSheet()}
function closeSheet(){clearTimeout(UI.rv);if(UI.sheet&&UI.sheet.k==='tvr'&&!UI.sheet.done)tvrSell(UI.sheet);if(UI.sheet&&UI.sheet.k==='clash'&&!UI.sheet.done)clashDo(UI.sheet,0);if(UI.sheet&&UI.sheet.k==='ott'&&!UI.sheet.done)ottAccept(UI.sheet);UI.sheet=null;$('sheet').innerHTML='';nextSheet();render()}
function setSpd(v){S.spd=v;clearInterval(UI.timer);UI.timer=null;if(v)UI.timer=setInterval(tick,[0,1100,550,240][v]);render()}

/* ================= RESEARCH ================= */
function buy(kind,id){
 if(kind==='gen'){const g=gG(id);if(S.rp<g.rp)return toast('Not enough research points.');S.rp-=g.rp;S.un.gen.push(id);news('New genre unlocked: '+g.n+'.')}
 else if(kind==='top'){const t=gT(id);if(S.rp<t.rp)return toast('Not enough research points.');S.rp-=t.rp;S.un.top.push(id);news('New story topic unlocked: '+t.n+'.')}
 else if(kind==='ind'){const i=gI(id),c=i.c*era();if(i.needOffice&&S.office<i.needOffice)return toast('You need a Mega studio first.');if(S.rp<i.rp)return toast('Not enough research points.');if(S.cash<c)return toast('You need '+cr(c)+' in cash.');S.rp-=i.rp;S.cash-=c;led('invS',-c);S.un.ind.push(id);seedTalent(id);news('You open an office in '+i.city+'. You can now make '+i.l+' films ('+i.n+').')}
 else if(kind==='dept'){const d=DEPT.find(x=>x.id===id),c=(d.c||0)*era();if(d.yr&&S.yr<d.yr)return toast('Available from '+d.yr+'.');if(S.rp<d.rp)return toast('Not enough research points.');if(S.cash<c)return toast('You need '+cr(c)+' in cash.');S.rp-=d.rp;S.cash-=c;led('invS',-c);S.un.dept.push(id);news('New department: '+d.n+'. '+d.d)}
 else if(kind==='office'){const o=OFFICE[S.office+1];if(!o)return;const c=o.c*era();if(S.fame<o.fame)return toast('Your studio needs fame '+o.fame+' first.');if(S.cash<c)return toast('You need '+cr(c)+' in cash.');S.cash-=c;led('invS',-c);S.office++;news('You move into the '+o.n+'! '+(S.office===1?'Big-budget films unlocked.':S.office===2?'Mega films unlocked, and you can shoot 2 films at once.':'Pan-India epics unlocked, 3 films at once, and you can open a Hollywood office.'))}
 save();render()}
function launchNew(role,ind){const c=.05*era();if(S.cash<c)return toast('You need '+cr(c)+'.');S.cash-=c;led('sal',-c);const t=mkTal(role,ind,1,S.yr-(role==='heroine'?19:21));t.own=1;t.sk=+rnd(3,9.8).toFixed(1);S.tal.push(t);toast(t.n+' joins your studio as a newcomer.');return t}
function distOK(p){return p.tier<=1&&S.prods.filter(x=>x.dist).length===0}
