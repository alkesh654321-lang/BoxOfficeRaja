
/* ================= GENRE MIXING, TONE, CERTIFICATE, INGREDIENTS ================= */
const PAIRS={'act|com':2,'com|hor':2,'com|rom':2,'bio|spo':2,'act|myth':2,'com|fam':2,'act|thr':2,'act|sci':2,'act|pat':2,'fam|soc':2,'bio|pat':2,'fam|rom':2,
 'act|rom':1,'hor|thr':1,'rom|thr':1,'com|soc':1,'fam|myth':1,'pat|spo':1,'com|sci':1,'bio|soc':1,'soc|thr':1,'rom|spo':1,'myth|sci':1,'com|spo':1,
 'hor|rom':-2,'fam|hor':-2,'bio|hor':-2,'hor|spo':-2,'myth|thr':-1,'fam|sci':-1,'hor|soc':-1,'com|pat':-1,'myth|soc':-1,'bio|com':-1,'pat|rom':-1,'his|rom':2,'act|his':2,'crm|thr':2,'act|crm':1,'com|crm':1,'mys|thr':2,'com|mys':1,'dan|rom':2,'com|dan':1,'act|sup':2,'com|sup':1,'fan|myth':2,'act|fan':1,'com|kid':2,'fam|kid':2,'ani|kid':2,'ani|myth':1,'ani|com':1,'pol|soc':2,'com|pol':1,'mil|pat':2,'bio|mil':1,'hor|kid':-2,'crm|kid':-2,'dan|hor':-1,'hor|mys':1,'his|sci':-1,'ani|crm':-2,'pol|rom':-1,'dan|mil':-2,'his|sup':-1,'fan|rom':1,'dan|fam':1,'his|mil':1,'crm|pol':1,'mil|rom':-1,'kid|thr':-2,'fan|kid':1,'ani|fan':2,'sci|sup':2};
const pairK=(a,b)=>[a,b].sort().join('|');
function pairFit(a,b){const k=pairK(a,b);if(PAIRS[k]!=null)return PAIRS[k];const h=hsh(k+(S.mixSeed||'x'))%10;return h<3?-1:h<7?0:1}
const genName=(g,g2)=>g2?gG(g).n+'-'+gG(g2).n.toLowerCase():gG(g).n;
const TONES=[['bal','Balanced','a bit of everything'],['mass','Mass','whistles, punchlines, heroism'],['class','Class','realistic and layered'],['dark','Dark','gritty and intense'],['light','Light','feel-good and breezy']];
const IND_TONE={bw:{mass:1,light:1},tw:{mass:2,class:-1},kw:{mass:2,class:1,dark:1},mw:{class:2,dark:1,mass:-1,light:1},sw:{mass:2,dark:1,light:-1},mr:{class:2,light:1,mass:-1},dw:{light:2,dark:-2},bn:{class:2,dark:1,mass:-1},pw:{light:2,mass:1,dark:-1},hw:{dark:1,class:1,light:1}};
const GEN_TONE={act:{mass:2,dark:1,class:-1},rom:{light:2,class:1,dark:-1},fam:{light:2,class:1,dark:-2},com:{light:2,mass:1,dark:-1},thr:{dark:2,class:1,light:-2},hor:{dark:2,light:1,class:-1},soc:{class:2,dark:1,mass:-1},bio:{class:2,mass:1},spo:{mass:1,class:1,light:1,dark:-1},pat:{mass:2,class:1,light:-1},myth:{mass:2,light:-1},sci:{mass:1,dark:1,class:1},his:{mass:2,class:1},crm:{dark:2,class:1,light:-1},mys:{dark:1,class:2,mass:-1},dan:{light:2,mass:1,dark:-2},sup:{mass:2,light:1,class:-1},fan:{mass:1,light:1},kid:{light:2,dark:-2},ani:{light:2,mass:1,dark:-1},pol:{class:2,dark:1,light:-1},mil:{mass:2,class:1,light:-1}};
const toneI=(ind,t)=>t==='bal'?0:(IND_TONE[ind]||{})[t]||0,toneG=(g,t)=>t==='bal'?0:(GEN_TONE[g]||{})[t]||0;
const CERT={U:{n:'U',d:'family audience, biggest market',m:1.1},UA:{n:'UA',d:'teens and adults',m:1},A:{n:'A',d:'adults only, smaller market, bolder films',m:.7}};
function certQ(p){const g=p.gen,adult=p.tone==='dark'||['thr','hor','crm'].includes(g);if(p.cert==='U')return adult?-.4:0;if(p.cert==='A')return adult?.45:['fam','com','rom','kid','ani','dan'].includes(g)?-.5:0;return 0}
const ING=[
 {id:'item',n:'Item song',c:.05,g:['act','com','rom','myth','dan','crm'],b:['soc','bio','thr','kid','ani','mys'],q:.15,h:1.08},
 {id:'dbl',n:'Double role for the hero',c:.02,g:['act','com','fam','thr','crm'],b:['bio','soc','spo','his'],q:.3,h:1.05},
 {id:'twist',n:'Twist ending',c:.01,g:['thr','hor','sci','soc','mys','crm'],b:['fam','rom','com','myth','kid','ani','dan'],q:.5,h:1},
 {id:'cameo',n:'Superstar cameo',c:.08,g:GEN.map(x=>x.id),b:[],q:0,h:1.1},
 {id:'foreign',n:'Foreign locations',c:.1,g:['rom','act','spo','sci','dan','sup'],b:['soc','bio','myth','his','pol'],q:.2,h:1.06},
 {id:'flash',n:'Flashback story',c:.01,g:['fam','rom','bio','myth','pat','his','mil','crm'],b:['com','hor','dan','kid'],q:.3,h:1},
 {id:'villain',n:'Cult villain',c:.03,g:['act','thr','myth','pat','sci','sup','fan','crm','his'],b:['rom','fam','com','kid','dan'],q:.4,h:1.05},
 {id:'climax',n:'Mega climax fight',c:.06,g:['act','myth','pat','sci','spo','sup','mil','his','fan'],b:['rom','fam','soc','bio','mys','pol','dan'],q:.3,h:1.05}];
const gIng=id=>ING.find(x=>x.id===id);
function ingFit(i,p){const a=x=>i.g.includes(x)?1:i.b.includes(x)?-1:0;const v=a(p.gen)+(p.gen2?a(p.gen2)*.5:0);return v>=1?1:v<=-.5?-1:0}
function ingCost(p){return (p.ing||[]).reduce((s,id)=>s+gIng(id).c,0)*TIER[p.tier].c*era()*(p.ind==='hw'?2.5:1)}
function mixPairUsed(a,b){return S.films.some(f=>f.gen2&&pairK(f.gen,f.gen2)===pairK(a,b))}
function extraQ(p){let q=0;const g2=p.gen2;
 if(g2){q+=pairFit(p.gen,g2)*.38+fitIG(p.ind,g2)*.2+fitTG(p.top,g2)*.2;if(!mixPairUsed(p.gen,g2)&&pairFit(p.gen,g2)>=1)q+=.2;if(S.films.slice(-3).some(f=>f.gen2&&pairK(f.gen,f.gen2)===pairK(p.gen,g2)))q-=1;
  const tc=S.trend.combo;if(tc&&pairK(tc[0],tc[1])===pairK(p.gen,g2))q+=.6}
 const t=p.tone||'bal';q+=toneI(p.ind,t)*.15+toneG(p.gen,t)*.2-(t==='bal'?0:.12)+(g2?toneG(g2,t)*.12:0);
 q+=certQ(p);(p.ing||[]).forEach(id=>{const i=gIng(id),f=ingFit(i,p);q+=f>0?i.q*.5:f<0?-.45:-.05});return q}
function extraH(p){let h=CERT[p.cert||'UA'].m;if(p.gen2&&!mixPairUsed(p.gen,p.gen2)&&pairFit(p.gen,p.gen2)>=1)h*=1.12;const tc=S.trend.combo;if(p.gen2&&tc&&pairK(tc[0],tc[1])===pairK(p.gen,p.gen2))h*=1.15;
 (p.ing||[]).forEach(id=>{const i=gIng(id);if(ingFit(i,p)>=0)h*=i.h});return h}
function mixFb(p){const out=[];if(p.gen2){const pf=pairFit(p.gen,p.gen2),nm=genName(p.gen,p.gen2).toLowerCase();out.push(pf>=2?'The '+nm+' mix was a masterstroke.':pf===1?'The '+nm+' mix worked well.':pf===0?'The '+nm+' mix was fine, nothing special.':'The '+nm+' mix confused audiences.');if(!mixPairUsed(p.gen,p.gen2)&&pf>=1)out.push('A fresh combination: audiences loved seeing something new.')}
 const t=p.tone||'bal';if(t!=='bal'){const v=toneI(p.ind,t)+toneG(p.gen,t);const tn=TONES.find(x=>x[0]===t)[1].toLowerCase();out.push(v>=2?'The '+tn+' tone was perfect for this film.':v>=1?'The '+tn+' tone suited it.':v===0?'The '+tn+' tone was a neutral choice.':'A '+tn+' tone did not suit this film.')}
 const cq=certQ(p);if(cq>=.4)out.push('The A certificate let you go bold, and it paid off.');else if(cq<=-.35)out.push(p.cert==='U'?'The U certificate forced you to tone it down too much.':'An adults-only certificate cut off the family audience this film needed.');
 (p.ing||[]).forEach(id=>{const i=gIng(id),f=ingFit(i,p);out.push(i.n+(f>0?' was a big hit with the crowd.':f<0?' felt out of place.':' added a little.'))});return out}
function recordMix(p){if(p.gen2)S.known['pr:'+pairK(p.gen,p.gen2)]=pairFit(p.gen,p.gen2);const t=p.tone||'bal';if(t!=='bal'){S.known['ti:'+p.ind+':'+t]=toneI(p.ind,t);S.known['tg2:'+p.gen+':'+t]=toneG(p.gen,t)}(p.ing||[]).forEach(id=>S.known['in:'+id+':'+p.gen+':'+(p.gen2||'')]=ingFit(gIng(id),p))}
/* (older version removed) */
/* (older version removed) */
