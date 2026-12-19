
/* ================= ACCOUNTS: LEDGER, P&L, BALANCE SHEET, CHARTS ================= */
const LEDN={bo:'Box office (your share)',rights:'Music, TV and OTT rights',ctr:'Films made for other studios',cinRev:'Raja Cinemas tickets and food',tvRev:'Raja TV ads',appRev:'Raja Play subscriptions',parkRev:'Theme park tickets',lib:'Film library',prize:'Target bonuses',spon:'Sponsor breaks (ads)',dealRev:'Partner films (your share)',dealCost:'Partner film fees',
 prod:'Film production',mkt:'Marketing campaigns',sal:'Star salaries and talent',train:'Star training',office:'Office running costs',cinCost:'Cinema running costs',tvCost:'TV channel costs',appCost:'Raja Play costs',parkCost:'Theme park costs',int:'Overdraft interest',other:'Events and one-off items',
 tax:'Tax (25%)',invS:'Offices and research',invE:'TV, app, park and school',invC:'Building and upgrading cinemas'};
const REV=['bo','rights','ctr','cinRev','tvRev','appRev','parkRev','lib','prize','spon','dealRev'],COST=['prod','mkt','sal','train','office','cinCost','tvCost','appCost','parkCost','dealCost','int'],INV=['invS','invE','invC'];
function ldg(){if(!S.led)S.led={cur:{},c0:S.cash,from:S.wk,h:[],trpW:[],subW:[]};return S.led}
function led(k,v){if(!v||!isFinite(v))return;const c=ldg().cur;c[k]=(c[k]||0)+v}
function ledOther(L){L=L||ldg();const tracked=Object.values(L.cur).reduce((a,b)=>a+b,0);return (S.cash-L.c0)-tracked}
function ledBiz(cp,tv,ap,pk){const C=cine(),cc=C.br.reduce((a,b)=>a+(b.lc||0),0);led('cinRev',cp+cc);led('cinCost',-cc);
 const tl=empL('tv'),tc=tl?tl*.02*era():0;if(tl){led('tvRev',tv+tc);led('tvCost',-tc)}
 const al=empL('ott'),ac=al?al*.15*era()+appx().subs*.0006:0;if(al){led('appRev',ap+ac);led('appCost',-ac)}
 const pl=empL('park'),pc=pl?pl*.05*era():0;if(pl){led('parkRev',pk+pc);led('parkCost',-pc)}
 const L=ldg();if(tl){L.trpW.push(+tvc().trp.toFixed(2));if(L.trpW.length>52)L.trpW.shift()}if(al){L.subW.push(+appx().subs.toFixed(1));if(L.subW.length>52)L.subW.shift()}}
function ledClose(){const L=ldg(),o=ledOther(L);const row={y:S.yr,from:L.from,...L.cur,other:o,worth:netWorth(),cash:S.cash,scr:chainScreens(),br:cine().br.length,trp:empL('tv')?+tvc().trp.toFixed(2):null,subs:empL('ott')?+appx().subs.toFixed(1):null,fame:+S.fame.toFixed(1),gross:S.yr0.bo||0,films:S.yr0.films||0};
 L.h.push(row);if(L.h.length>80)L.h.shift();L.cur={};L.c0=S.cash;L.from=1}
function pnl(r){const rev=REV.reduce((a,k)=>a+(r[k]||0),0),oth=r.other||0,cost=COST.reduce((a,k)=>a+(r[k]||0),0)+(oth<0?oth:0),revT=rev+(oth>0?oth:0),pbt=revT+cost,tax=r.tax||0,inv=INV.reduce((a,k)=>a+(r[k]||0),0);return {rev:revT,cost,pbt,tax,net:pbt+tax,inv,cash:pbt+tax+inv}}
function curRow(){const L=ldg();return {y:S.yr,from:L.from,...L.cur,other:ledOther(L)}}
// pure TV/app rates for display (the old screen called tvWeek(), which lowered the rating every time the screen redrew)
function tvRate(){const l=empL('tv');return l?tvc().trp*l*.05*era()-l*.02*era():0}
// balance sheet
function bsheet(){const C=cine(),cin=C.br.reduce((a,b)=>a+(b.paid||0)*Math.max(.3,1-(S.yr-b.yr)*.04),0)+C.cons.reduce((a,x)=>a+(x.paid||0),0),emp=(S.empPaid||0)*.8,off=OFFICE.slice(1,S.office+1).reduce((a,o)=>a+o.c*era()*.5,0),lib=(S.lib||0)*6,
 wip=S.prods.reduce((a,p)=>a+(p.dist?0:(p.paid||0)),0),cash=Math.max(0,S.cash),od=Math.max(0,-S.cash),y=S.biz?S.biz.y:{},bt=Math.max(0,Object.values(y).reduce((a,b)=>a+b,0))*TAX;
 const A=[['Cash in bank',cash],['Raja Cinemas buildings',cin],['TV, app, park and school',emp],['Studio offices',off],['Film library',lib],['Films being made',wip]],Lb=[['Overdraft',od],['Business tax due at year end',bt]];
 const ta=A.reduce((a,x)=>a+x[1],0),tl=Lb.reduce((a,x)=>a+x[1],0);return {A,Lb,ta,tl,nw:ta-tl}}
function netWorth(){return Math.max(0,bsheet().nw)}
/* ---------- views ---------- */
const kvr=(n,v,cls)=>`<div class="kv"><span>${n}</span><b class="${cls||''}">${cr(v)}</b></div>`;
function vPnl(){const L=ldg(),ys=[curRow()].concat(L.h.slice().reverse()),i=Math.min(UI.py!=null?UI.py:(S.wk<8&&L.h.length?1:0),ys.length-1),r=ys[i],P=pnl(r),cur=i===0;
 const line=k=>r[k]?`<div class="kv"><span>${LEDN[k]}</span><b class="${r[k]>=0?'':'neg'}">${r[k]<0?'−':''}${cr(Math.abs(r[k]))}</b></div>`:'';
 return `<div class="card"><h3>📒 Profit and loss account</h3><div class="chips">${ys.slice(0,8).map((x,j)=>`<button class="chip ${i===j?'on':''}" data-a="pyr" data-v="${j}">${j===0?x.y+' so far':x.y}</button>`).join('')}</div>
 <p class="sub">${cur?'This year until week '+S.wk+'.':'Full year '+r.y+'.'}${r.from>1?' Records start from week '+r.from+'.':''} Money counted when it comes in or goes out.</p>
 <div class="lbl">Money earned</div>${REV.map(line).join('')}${(r.other||0)>0?line('other'):''}<div class="kv" style="border-top:1px solid var(--line);padding-top:6px"><span><b>Total earned</b></span><b class="pos">${cr(P.rev)}</b></div>
 <div class="lbl">Money spent</div>${COST.map(line).join('')}${(r.other||0)<0?line('other'):''}<div class="kv" style="border-top:1px solid var(--line);padding-top:6px"><span><b>Total spent</b></span><b class="neg">−${cr(Math.abs(P.cost))}</b></div>
 <div class="kv" style="font-size:15.5px"><span><b>Profit before tax</b></span><b class="${P.pbt>=0?'pos':'neg'}">${P.pbt<0?'−':''}${cr(Math.abs(P.pbt))}</b></div>${line('tax')}
 <div class="kv" style="font-size:17px;border-top:2px solid var(--gd);padding-top:8px"><span><b>Net profit</b></span><b class="${P.net>=0?'pos':'neg'}" style="font-size:18px">${P.net<0?'−':''}${cr(Math.abs(P.net))}</b></div></div>
 <div class="card"><h3>🏗️ Money invested</h3><p class="sub">Buildings and businesses you bought. Not a loss: they show up on the balance sheet.</p>${INV.map(line).join('')||'<p class="sub">Nothing invested this period.</p>'}
 <div class="kv" style="border-top:1px solid var(--line);padding-top:6px"><span><b>Change in cash</b></span><b class="${P.cash>=0?'pos':'neg'}">${P.cash<0?'−':''}${cr(Math.abs(P.cash))}</b></div><p class="sub">Net profit minus money invested = how much your cash went up or down.</p></div>`}
function vBs(){const B=bsheet();const row=x=>`<div class="kv"><span>${x[0]}</span><b>${cr(x[1])}</b></div>`;
 return `<div class="card"><h3>🏦 Balance sheet</h3><p class="sub">Everything you own and owe, right now (week ${S.wk}, ${S.yr}).</p>
 <div class="lbl">What you own</div>${B.A.filter(x=>x[1]>0).map(row).join('')}<div class="kv" style="border-top:1px solid var(--line);padding-top:6px"><span><b>Total owned</b></span><b class="pos">${cr(B.ta)}</b></div>
 <div class="lbl">What you owe</div>${B.Lb.filter(x=>x[1]>0).map(row).join('')||'<p class="sub">Nothing. No debts.</p>'}<div class="kv" style="border-top:1px solid var(--line);padding-top:6px"><span><b>Total owed</b></span><b class="neg">${B.tl?'−'+cr(B.tl):cr(0)}</b></div>
 <div class="kv" style="font-size:17px;border-top:2px solid var(--gd);padding-top:8px"><span><b>Net worth</b></span><b style="color:var(--gd);font-size:18px">${cr(B.nw)}</b></div>
 <p class="sub">Cinemas lose 4% of their value every year as they age (never below 30%). Businesses are valued at 80% of what you paid. The film library is worth about 6 years of its income.</p></div>`}
/* ---------- charts ---------- */
const CHS=[['worth','Net worth'],['profit','Net profit'],['mix','Income sources'],['gross','Box office'],['biz','Businesses'],['scr','Cinema screens'],['trp','TV rating'],['subs','Subscribers'],['fame','Fame']];
const BIZC=[['cinRev','cinCost','Cinemas','#F2C94C',''],['tvRev','tvCost','Raja TV','#1BB3A0','6 4'],['appRev','appCost','Raja Play','#E8336F','2 3'],['parkRev','parkCost','Park','#B9A9FF','10 3 2 3']];
function chHist(){const L=ldg(),h=L.h.slice(),w=S.worth||[];const ys={};w.forEach(x=>ys[x.y]={y:x.y,worth:x.v});h.forEach(r=>ys[r.y]=Object.assign(ys[r.y]||{},r));return Object.values(ys).sort((a,b)=>a.y-b.y)}
function fmtv(v,k){return k==='trp'?v.toFixed(1):k==='fame'?Math.round(v)+'':k==='scr'?Math.round(v)+'':k==='subs'?(v>=100?(v/100).toFixed(2)+' cr':v.toFixed(1)+' L'):(v<0?'−':'')+cr(Math.abs(v))}
function svgBars(pts,k,sel){const W=340,H=170,pl=4,pb=22,pt=16,n=pts.length,mx=Math.max(...pts.map(p=>p.v),0),mn=Math.min(...pts.map(p=>p.v),0),rg=(mx-mn)||1,bw=Math.max(3,Math.min(26,(W-pl*2)/n-3)),gap=(W-pl*2)/n,y0=pt+(mx/rg)*(H-pt-pb);
 let s=`<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;touch-action:manipulation" role="img">`;
 s+=`<line x1="0" x2="${W}" y1="${y0}" y2="${y0}" stroke="rgba(255,246,230,.25)" stroke-width="1"/>`;
 pts.forEach((p,i)=>{const x=pl+i*gap+(gap-bw)/2,h=Math.abs(p.v)/rg*(H-pt-pb),y=p.v>=0?y0-h:y0,on=sel===i,c=p.v<0?'#F0545C':p.now?'#FFE29A':'#F2C94C';
  s+=`<rect x="${pl+i*gap}" y="0" width="${gap}" height="${H}" fill="transparent" data-a="chsel" data-v="${i}"/><rect x="${x}" y="${y}" width="${bw}" height="${Math.max(1.5,h)}" rx="3" fill="${c}" opacity="${sel==null||on?1:.45}" pointer-events="none" ${p.now?'stroke="#FFE29A" stroke-dasharray="3 2" fill-opacity=".55"':''}/>`;
  if(n<=12||i%Math.ceil(n/8)===0||i===n-1)s+=`<text x="${pl+i*gap+gap/2}" y="${H-6}" text-anchor="middle" font-size="10" fill="#B9A9DA">${p.lab}</text>`});
 return s+'</svg>'}
function svgLines(series,labs,sel){const W=340,H=180,pl=4,pr=4,pb=22,pt=14,n=labs.length,all=series.flatMap(s=>s.v.filter(v=>v!=null)),mx=Math.max(...all,0),mn=Math.min(...all,0),rg=(mx-mn)||1,X=i=>pl+(n<2?(W-pl-pr)/2:i*(W-pl-pr)/(n-1)),Y=v=>pt+(mx-v)/rg*(H-pt-pb);
 let s=`<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block" role="img"><line x1="0" x2="${W}" y1="${Y(0)}" y2="${Y(0)}" stroke="rgba(255,246,230,.25)"/>`;
 if(sel!=null)s+=`<line x1="${X(sel)}" x2="${X(sel)}" y1="${pt-6}" y2="${H-pb}" stroke="rgba(255,246,230,.35)" stroke-dasharray="2 3"/>`;
 series.forEach(se=>{let d='';se.v.forEach((v,i)=>{if(v==null)return;d+=(d?'L':'M')+X(i).toFixed(1)+' '+Y(v).toFixed(1)});if(d)s+=`<path d="${d}" fill="none" stroke="${se.c}" stroke-width="2" stroke-dasharray="${se.d||''}" stroke-linejoin="round" stroke-linecap="round"/>`;
  se.v.forEach((v,i)=>{if(v!=null&&(n<=15||i===sel))s+=`<circle cx="${X(i)}" cy="${Y(v)}" r="${i===sel?4.5:2.6}" fill="${se.c}" stroke="#22173F" stroke-width="1.5"/>`})});
 labs.forEach((l,i)=>{s+=`<rect x="${X(i)-(W/n)/2}" y="0" width="${W/n}" height="${H}" fill="transparent" data-a="chsel" data-v="${i}"/>`;if(n<=12||i%Math.ceil(n/8)===0||i===n-1)s+=`<text x="${X(i)}" y="${H-6}" text-anchor="${i===0&&n>1?'start':i===n-1&&n>1?'end':'middle'}" font-size="10" fill="#B9A9DA">${l}</text>`});return s+'</svg>'}
function vCharts(){const k=UI.ch||'worth',H=chHist(),cr0=curRow(),P0=pnl(cr0),rng=UI.chR||10;let body='',note='',sel=UI.chSel;
 const yl=y=>"'"+String(y).slice(2);
 const series=(f,nowV)=>{let pts=H.map(r=>({lab:yl(r.y),y:r.y,v:f(r)})).filter(p=>p.v!=null&&isFinite(p.v));if(nowV!=null)pts.push({lab:'now',y:S.yr,v:nowV,now:1});return rng?pts.slice(-rng):pts};
 const tip=(pts)=>{const i=sel!=null&&sel<pts.length?sel:Math.max(0,pts.length-(S.wk<8&&pts.length>1&&k!=='worth'?2:1)),p=pts[i];return p?`<div class="kv" style="margin-top:4px"><span>${p.now?S.yr+' (so far)':p.y}</span><b style="color:var(--gd2)">${fmtv(p.v,k)}</b></div>`:''};
 if(k==='mix'){const ys=[cr0].concat(ldg().h.slice().reverse()),i=Math.min(UI.py!=null?UI.py:(S.wk<8&&ldg().h.length?1:0),ys.length-1),r=ys[i],items=REV.map(x=>[LEDN[x],r[x]||0]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]),tot=items.reduce((a,x)=>a+x[1],0)||1;
  body=`<div class="chips">${ys.slice(0,6).map((x,j)=>`<button class="chip ${i===j?'on':''}" data-a="pyr" data-v="${j}">${j===0?x.y+' so far':x.y}</button>`).join('')}</div>`+(items.length?items.map(x=>`<div style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 8px;font-size:13.5px;margin-top:6px"><span>${x[0]}</span><b>${cr(x[1])} · ${Math.round(x[1]/tot*100)}%</b><div class="bar" style="grid-column:1/-1;height:8px"><i style="width:${x[1]/tot*100}%;background:var(--gd);border-radius:4px"></i></div></div>`).join(''):'<p class="sub">No income recorded yet for this period.</p>');
  note='Where your money came from. Tap a year above.'}
 else if(k==='biz'){const rows=H.filter(r=>r.cinRev!=null||r.tvRev!=null||r.appRev!=null||r.parkRev!=null).concat([Object.assign({now:1,y:S.yr},cr0)]),R2=rng?rows.slice(-rng):rows,labs=R2.map(r=>r.now?'now':yl(r.y));
  const se=BIZC.filter(b=>R2.some(r=>r[b[0]]!=null)).map(b=>({n:b[2],c:b[3],d:b[4],v:R2.map(r=>r[b[0]]!=null?(r[b[0]]||0)+(r[b[1]]||0):null)}));
  if(!se.length)body='<p class="sub">Buy a cinema, TV channel, app or park to see their profits here.</p>';else{const i=sel!=null&&sel<labs.length?sel:Math.max(0,labs.length-(S.wk<8&&labs.length>1?2:1));
  body=`<div class="chips" style="gap:10px;margin-bottom:4px">${se.map(s=>`<span style="display:inline-flex;align-items:center;gap:6px;font-size:12.5px"><svg width="22" height="8"><line x1="1" x2="21" y1="4" y2="4" stroke="${s.c}" stroke-width="2.5" stroke-dasharray="${s.d}"/></svg>${s.n}</span>`).join('')}</div>`+svgLines(se,labs,i)+
  `<div class="lbl">${R2[i].now?S.yr+' so far':R2[i].y}</div>`+se.map(s=>`<div class="kv"><span><svg width="18" height="8"><line x1="1" x2="17" y1="4" y2="4" stroke="${s.c}" stroke-width="2.5" stroke-dasharray="${s.d}"/></svg> ${s.n}</span><b class="${(s.v[i]||0)>=0?'':'neg'}">${s.v[i]==null?'—':fmtv(s.v[i],'x')}</b></div>`).join('')}
  note='Profit of each business after its running costs, before tax. Tap the chart to pick a year.'}
 else{const map={worth:[r=>r.worth,netWorth(),'Net worth at the end of each year.'],profit:[r=>r.bo!=null||r.prod!=null?pnl(r).net:null,P0.net,'Net profit after tax each year. Red bars are losses.'],gross:[r=>r.gross||null,S.yr0.bo,'Total ticket sales of your films each year (before the cinemas take their share).'],
  scr:[r=>r.scr,chainScreens(),'Raja Cinemas screens at the end of each year.'],trp:[r=>r.trp,empL('tv')?tvc().trp:null,'Raja TV rating (TRP) at the end of each year.'],subs:[r=>r.subs,empL('ott')?appx().subs:null,'Raja Play subscribers (L = lakh, cr = crore).'],fame:[r=>r.fame,S.fame,'Your studio fame at the end of each year.']}[k];
  const pts=series(map[0],map[1]);note=map[2];
  if(k==='trp'||k==='subs'){const wk=k==='trp'?ldg().trpW:ldg().subW;if(wk.length>3)note+=' The small chart shows the last '+wk.length+' weeks.';
   body=pts.length?svgBars(pts,k,sel!=null&&sel<pts.length?sel:null)+tip(pts)+(wk.length>3?svgLines([{c:k==='trp'?'#1BB3A0':'#E8336F',v:wk}],wk.map((_,i)=>i===0?'-'+wk.length+'w':i===wk.length-1?'now':''),null).replace('height="100%"',''):''):`<p class="sub">${k==='trp'?'Buy Raja TV':'Buy Raja Play'} on the Businesses tab first.</p>`}
  else body=pts.length?svgBars(pts,k,sel!=null&&sel<pts.length?sel:null)+tip(pts):'<p class="sub">Not enough history yet. Charts fill in at the end of each year.</p>'}
 return `<div class="card"><h3>📈 Charts</h3><div class="chips">${CHS.map(c=>`<button class="chip ${k===c[0]?'on':''}" data-a="chk" data-v="${c[0]}">${c[1]}</button>`).join('')}</div>
 ${k!=='mix'?`<div class="chips" style="margin-top:-4px">${[[10,'Last 10 years'],[0,'All years']].map(x=>`<button class="chip ${rng===x[0]?'on':''}" data-a="chr" data-v="${x[0]}" style="font-size:12px;padding:5px 10px">${x[1]}</button>`).join('')}</div>`:''}
 ${body}<p class="sub">${note}</p></div>`}
function vEmpTabs(){const t=UI.et||'biz';return `<div class="chips" style="position:sticky;top:0;z-index:2">${[['biz','🏢 Businesses'],['ch','📈 Charts'],['pl','📒 Profit and loss'],['bs','🏦 Balance sheet']].map(x=>`<button class="chip ${t===x[0]?'on':''}" data-a="etab" data-v="${x[0]}">${x[1]}</button>`).join('')}</div>`}
