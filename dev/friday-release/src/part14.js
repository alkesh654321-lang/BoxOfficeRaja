
/* ================= CINEMAS: TIERS, SMALL TOWNS, CIRCUITS ================= */
const CIRC={bom:'Bombay',guj:'Gujarat',dup:'Delhi-UP',epb:'East Punjab',raj:'Rajasthan',cpci:'CP-CI-Berar',niz:'Nizam',and:'Andhra',mys:'Mysore',tn:'Tamil Nadu',ker:'Kerala',ben:'Bengal and North-East',bih:'Bihar-Jharkhand',ori:'Odisha'};
const CIRC_IND={bom:['mr','bw'],guj:['dw','bw'],dup:['bw'],epb:['pw','bw'],raj:['bw'],cpci:['bw'],niz:['tw'],and:['tw'],mys:['sw'],tn:['kw'],ker:['mw'],ben:['bn'],bih:['bw'],ori:['bw']};
const TIER_N={1:'Tier 1 metro',2:'Tier 2 city',3:'Tier 3 city',4:'Small town',5:'Abroad'};
const SIZES={1:[6,8,12,16],2:[3,6,8,10],3:[1,2,4],4:[1,2],5:[6,8,12]};
const seatsFor=b=>b.sc<=2?11000:SEATS;
function cityLock(c,sc){sc=sc||SIZES[c.t][0];const C=cine(),here=C.br.filter(b=>b.c===c.id).length+C.cons.filter(x=>x.c===c.id).length;
 if(sc>=3&&S.yr<1997)return 'Multiplexes arrive in 1997. Single screens can open now.';
 if(c.t===1){if(here>=3)return 'You already have 3 branches in this city.';if(inBr()<3)return 'Big-metro landlords only deal with chains of 3+ branches.'}
 else if(here>=1)return C.cons.some(x=>x.c===c.id)?'Already under construction here.':'You already have a branch here.';
 if(c.w){if((S.lvl||1)<6)return 'Needs studio level 6 (International production house).';if(inBr()<8)return 'Needs 8 branches in India first.';if((c.id==='nyc'||c.id==='lax')&&wBr()<3)return 'Needs 3 branches abroad first.'}return ''}
/* (older version removed) */
/* (older version removed) */
function chainCapW(){return cine().br.reduce((a,b)=>a+b.sc*seatsFor(b)*.9*tPrice(b,gCity(b.c))/1e7,0)}
function openBranch(cid,sc,quiet,disc){const c=gCity(cid),cost=buildCost(c,sc)*(disc||1),l=cityLock(c,sc);if(l)return quiet?0:toast(l);if(S.cash<cost)return quiet?0:toast('You need '+cr(cost)+'.');S.cash-=cost;led('invC',-cost);
 cine().cons.push({c:cid,sc,start:aw(),until:aw()+buildWks(c,sc)-(sc<=2?8:0),paid:cost});if(!quiet)news('Construction starts on '+(sc<=2?(sc===1?'a single-screen theatre':'a 2-screen cinema'):'a '+sc+'-screen Raja Cinemas')+' in '+c.n+'.');save();return 1}
// circuits
function circStats(){const o={};cine().br.forEach(b=>{const c=gCity(b.c);if(c.w)return;o[c.ci]=o[c.ci]||{n:0,sc:0};o[c.ci].n++;o[c.ci].sc+=b.sc});return o}
const circLvl=n=>Math.min(3,Math.floor(n/4));
function circBoost(p){if(p.ind==='hw')return 1;const st=circStats();let b=0;Object.keys(st).forEach(ci=>{const l=circLvl(st[ci].n);if(!l)return;if((CIRC_IND[ci]||[]).includes(p.ind))b+=l*.06;else if(p.ind==='bw'&&(CIRC_IND[ci]||[]).includes('bw'))b+=l*.02});return 1+Math.min(.3,b)}
function townsLeft(ci){return CITY.filter(c=>c.ci===ci&&c.t===4&&!cityLock(c,1))}
function buyTowns(ci){const ts=townsLeft(ci),cost=ts.reduce((a,c)=>a+buildCost(c,1)*.85,0);if(!ts.length)return toast('No small towns left to buy here.');if(S.cash<cost)return toast('You need '+cr(cost)+'.');
 let n=0;ts.forEach(c=>{if(openBranch(c.id,1,1,.85))n++});news('You buy up '+n+' small-town theatres in the '+CIRC[ci]+' circuit.');toast(n+' single screens are being built in the '+CIRC[ci]+' circuit.');save()}
function circCard(){const st=circStats(),ks=Object.keys(CIRC);
 return `<div class="lbl">Distribution circuits</div><p class="sub" style="margin:0">Own 4, 8 or 12 cinemas in a circuit and your films in its language open bigger there.</p><div class="ppl">${ks.map(ci=>{const s=st[ci]||{n:0,sc:0},l=circLvl(s.n),left=townsLeft(ci),cost=left.reduce((a,c)=>a+buildCost(c,1)*.85,0);
  return `<div class="pp" style="grid-template-columns:1fr auto"><div><b>${CIRC[ci]}</b><small>${s.n} cinemas · ${s.sc} screens${l?' · <span style="color:var(--gd2)">power '+l+': +'+l*6+'% openings</span>':''}<br>${left.length?left.length+' small towns free':'all small towns owned'}</small></div>${left.length?`<button class="btn alt" style="padding:7px 10px;font-size:12.5px" data-a="ctowns" data-v="${ci}">Buy towns<br>${cr(cost)}</button>`:''}</div>`}).join('')}</div>`}
function cbrList(s){const tab=s.tab||(inBr()<3?4:2);return CITY.filter(c=>tab===5?c.w:c.t===tab).filter(c=>tab===5||!s.ci||c.ci===s.ci).filter(c=>!s.q||(c.n+' '+c.st).toLowerCase().includes(s.q.toLowerCase()))}
function shCbr(s){const tab=s.tab||(inBr()<3?4:2),list=cbrList(s);const sz=SIZES[tab],sc=sz.includes(s.sc)?s.sc:sz[Math.min(1,sz.length-1)];s.sc=sc;
 return `<div class="row"><h2 style="flex:1">New cinema</h2><button class="btn alt" data-a="close">✕</button></div>
 <div class="chips">${[1,2,3,4,5].map(t=>`<button class="chip ${tab===t?'on':''}" data-a="ctab" data-v="${t}">${['','Tier 1','Tier 2','Tier 3','Small towns','🌍 World'][t]}</button>`).join('')}</div>
 <input type="search" id="csearch" placeholder="Search a city or state" value="${esc(s.q||'')}" style="width:100%;background:var(--s1);border:1.5px solid var(--line);color:var(--iv);border-radius:12px;padding:10px 12px;font:15px var(--bd)">
 ${tab<5?`<div class="chips"><button class="chip ${!s.ci?'on':''}" data-a="cci" data-v="">All circuits</button>${Object.keys(CIRC).map(ci=>`<button class="chip ${s.ci===ci?'on':''}" data-a="cci" data-v="${ci}">${CIRC[ci]}</button>`).join('')}</div>`:''}
 <div class="lbl">Size</div><div class="chips">${sz.map(n=>`<button class="chip ${sc===n?'on':''}" data-a="csc" data-v="${n}">${n===1?'Single screen':n===2?'2 screens':n+' screens'}</button>`).join('')}</div>
 <div class="ppl" id="clist">${cityRows(list,sc)}</div>`}
function cityRows(list,sc){if(!list.length)return '<p class="sub">No places match.</p>';return list.map(c=>{const l=cityLock(c,sc),cost=buildCost(c,sc),langs=c.lang.map(i=>gI(i).l).join(', '),here=cine().br.filter(b=>b.c===c.id).length;
 return `<button class="pp ${l?'lock':''}" style="grid-template-columns:1fr auto" ${l?'':`data-a="copen" data-v="${c.id}"`}><div><b>${c.w?'🌍 ':''}${esc(c.n)}${here?` <span class="tag g">${here} owned</span>`:''}</b><small>${c.st?esc(c.st)+' · '+CIRC[c.ci]+' circuit<br>':''}Crowds ${c.dem>=1.5?'huge':c.dem>=1.1?'big':c.dem>=.85?'medium':'small'} · rent ${c.cost>=1.4?'very high':c.cost>=1?'high':c.cost>=.6?'medium':'low'} · rivals ${c.comp>=1.2?'many':c.comp>=.9?'some':'few'}<br>Loves ${langs} films${c.t>=3?' · mass audience':c.t===1?' · class audience':''} · ${buildWks(c,sc)-(sc<=2?8:0)} weeks to build</small>${l?`<br><small style="color:var(--bad)">${l}</small>`:''}</div><div class="fee">${cr(cost)}</div></button>`}).join('')}
