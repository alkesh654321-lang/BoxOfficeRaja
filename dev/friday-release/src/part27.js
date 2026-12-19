
/* ================= V2.8: CINEMAS TAB (profit and loss of every branch) ================= */
const CTIER=c=>c.w?'World':['','Tier 1','Tier 2','Tier 3','Small town'][c.t]||'Other';
vEmpTabs=function(){const t=UI.et||'biz';return `<div class="chips" style="position:sticky;top:0;z-index:2">${[['biz','🏢 Businesses'],['cin','🎟️ Cinemas'],['ch','📈 Charts'],['pl','📒 Profit and loss'],['bs','🏦 Balance sheet']].map(x=>`<button class="chip ${t===x[0]?'on':''}" data-a="etab" data-v="${x[0]}">${x[1]}</button>`).join('')}</div>`};
const _vEmp27=vEmp;vEmp=function(){return UI.et==='cin'?vCinemas():_vEmp27.apply(this,arguments)};
const bPace=b=>(b.av!=null?b.av:b.lp||0)*52;
function vCinemas(){const C=cine(),br=C.br,g=UI.cg||'tier',so=UI.cs||'profit',fi=UI.cf||'all',hasL=br.some(b=>b.lyp!=null),md=hasL?(UI.cy||(S.wk<13?'last':'now')):'now',V=b=>md==='last'?(b.lyp||0):(b.yp||0),VN=md==='last'?'last year':'this year';
 if(!br.length)return `<div class="card"><h3>🎟️ Raja Cinemas</h3><p class="sub">You have no cinemas yet. Open your first branch from the Businesses tab, then every city's profit and loss shows up here.</p><button class="btn" data-a="cbr">Open a new branch</button></div>${C.cons.map(x=>`<div class="note">🏗️ Building in ${gCity(x.c).n}: opens in ${Math.max(0,x.until-aw())} weeks</div>`).join('')}<div class="card">${circCard()}</div>`;
 const yp=br.reduce((a,b)=>a+(b.yp||0),0),lyp=br.some(b=>b.lyp!=null)?br.reduce((a,b)=>a+(b.lyp||0),0):null,sc=br.reduce((a,b)=>a+b.sc,0),occ=br.reduce((a,b)=>a+(b.occ||0)*b.sc,0)/Math.max(1,sc),loss=br.filter(b=>V(b)<0).length;
 const srt=[...br].sort((a,b)=>V(b)-V(a)),best=srt[0],worst=srt[srt.length-1];
 let h=`<div class="card"><div class="row"><h3 style="flex:1">🎟️ Raja Cinemas</h3><span class="tag g">${br.length} cinemas · ${sc} screens</span></div>
 <div class="cgrid"><div><small>Profit this year</small><b class="${yp>=0?'pos':'neg'}">${cr(yp)}</b></div><div><small>Last year</small><b class="${(lyp||0)>=0?'pos':'neg'}">${lyp==null?'—':cr(lyp)}</b></div><div><small>Seats filled</small><b>${Math.round(occ*100)}%</b></div><div><small>Losing money (${VN})</small><b class="${loss?'neg':'pos'}">${loss} of ${br.length}</b></div></div>
 ${br.length>1?`<div class="kv"><span>🏆 Best: ${esc(gCity(best.c).n)}</span><b class="${V(best)>=0?'pos':'neg'}">${cr(V(best))}</b></div><div class="kv"><span>⚠️ Weakest: ${esc(gCity(worst.c).n)}</span><b class="${V(worst)>=0?'pos':'neg'}">${cr(V(worst))}</b></div>`:''}</div>`;
 h+=`<div class="cctl"><label>Group by<select id="cgSel">${[['tier','City tier'],['circ','Circuit'],['state','State'],['none','No groups']].map(x=>`<option value="${x[0]}" ${g===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></label>
 <label>Sort by<select id="csSel">${[['profit','Most profit first'],['loss','Biggest loss first'],['full','Fullest halls first'],['name','City name']].map(x=>`<option value="${x[0]}" ${so===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select></label></div>
 ${hasL?`<div class="chips">${[['now','This year so far'],['last','Last year']].map(x=>`<button class="chip ${md===x[0]?'on':''}" data-a="cyr" data-v="${x[0]}">${x[1]}</button>`).join('')}</div>`:''}<div class="chips">${[['all','All'],['profit','Making profit'],['loss','Losing money']].map(x=>`<button class="chip ${fi===x[0]?'on':''}" data-a="cfil" data-v="${x[0]}">${x[1]}</button>`).join('')}</div>`;
 let L=br.filter(b=>fi==='all'||(fi==='loss'?V(b)<0:V(b)>=0));
 const cmp={profit:(a,b)=>V(b)-V(a),loss:(a,b)=>V(a)-V(b),full:(a,b)=>(b.occ||0)-(a.occ||0),name:(a,b)=>gCity(a.c).n.localeCompare(gCity(b.c).n)}[so];L.sort(cmp);
 const key=b=>{const c=gCity(b.c);return g==='tier'?(c.w?9:c.t):g==='circ'?(c.w?'World':(CIRC[c.ci]||c.ci)):g==='state'?(c.w?'World':c.st):''};
 const lab=(k,b)=>{const c=gCity(b.c);return g==='tier'?CTIER(c):k};
 const groups=[];L.forEach(b=>{const k=key(b);let G=groups.find(x=>x.k===k);if(!G){G={k,n:lab(k,b),b:[]};groups.push(G)}G.b.push(b)});
 if(g==='tier')groups.sort((a,b)=>a.k-b.k);else if(g!=='none')groups.sort((a,b)=>b.b.reduce((s,x)=>s+V(x),0)-a.b.reduce((s,x)=>s+V(x),0));
 if(!L.length)h+=`<div class="card"><p class="sub">No cinemas match. ${fi==='loss'?'Good news: none are losing money this year.':''}</p></div>`;
 groups.forEach(G=>{const t=G.b.reduce((s,x)=>s+V(x),0);
  h+=`<div class="card cgrp">${g!=='none'?`<div class="row"><h3 style="flex:1">${esc(G.n)}</h3><small class="sub" style="margin:0">${G.b.length} cinema${G.b.length>1?'s':''}</small><b class="${t>=0?'pos':'neg'}" style="margin-left:10px">${cr(t)}</b></div>`:''}
  ${G.b.map(b=>{const c=gCity(b.c),p=V(b),o=Math.round((b.occ||0)*100);return `<button class="crow" data-a="bdet" data-v="${b.id}"><div class="cl"><b>${c.w?'🌍 ':''}${esc(c.n)}</b><small>${c.w?'':esc(c.st)+' · '}${CTIER(c)} · ${b.sc} screen${b.sc>1?'s':''} · ${POL[b.pol].n}</small><span class="ob"><i style="width:${o}%"></i></span><small>${o}% seats filled</small></div><div class="cr"><b class="${p>=0?'pos':'neg'}">${cr(p)}</b><small>${VN}</small>${md==="last"?`<small>this year so far ${cr(b.yp||0)}</small>`:`<small class="${bPace(b)>=0?'pos':'neg'}">${cr(bPace(b))}/yr pace</small>${b.lyp!=null?`<small>last year ${cr(b.lyp)}</small>`:''}`}</div></button>`}).join('')}</div>`});
 h+=C.cons.map(x=>`<div class="note">🏗️ Building in ${gCity(x.c).n}: ${x.sc} screens, opens in ${Math.max(0,x.until-aw())} weeks</div>`).join('');
 h+=`<div class="btns"><button class="btn" data-a="cbr">Open a new branch</button></div><div class="card">${circCard()}</div>`;
 return h}
document.addEventListener('click',e=>{const t=e.target.closest('[data-a=cfil],[data-a=cyr]');if(t){e.stopPropagation();if(t.dataset.a==='cfil')UI.cf=t.dataset.v;else UI.cy=t.dataset.v;render()}},true);
document.addEventListener('change',e=>{const t=e.target;if(t.id==='cgSel'){UI.cg=t.value;render()}else if(t.id==='csSel'){UI.cs=t.value;render()}});
(function(){const st=document.createElement('style');st.textContent=`
.cgrid{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:6px 0 8px}
.cgrid>div{background:var(--s2);border:1px solid var(--line);border-radius:12px;padding:9px 10px}
.cgrid small{display:block;color:var(--mu);font-size:12px}.cgrid b{font:700 18px/1.2 var(--dsp)}
.cctl{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:4px 0 8px}
.cctl label{display:flex;flex-direction:column;gap:4px;font:600 12px/1 var(--bd);color:var(--mu)}
.cctl select{background:var(--s1);color:var(--iv);border:1.5px solid var(--line);border-radius:10px;padding:10px;font:600 14px var(--bd);min-height:44px}
.cgrp{gap:6px}
.crow{display:grid;grid-template-columns:1fr auto;gap:10px;width:100%;text-align:left;background:var(--s2);border:1px solid var(--line);border-radius:12px;padding:10px 11px;color:var(--iv);align-items:center}
.crow .cl b{display:block;font-size:15px}.crow small{display:block;color:var(--mu);font-size:12px;line-height:1.35}
.crow .cr{text-align:right}.crow .cr b{font:700 16px/1.2 var(--dsp)}
.crow .ob{display:block;height:5px;border-radius:3px;background:rgba(255,255,255,.08);margin:6px 0 2px;overflow:hidden;max-width:180px}
.crow .ob i{display:block;height:100%;background:linear-gradient(90deg,var(--mg),var(--gd))}
.cinall{width:100%;margin-top:8px}`;document.head.appendChild(st)})();
