
/* ================= STAR ROSTER & SIGNATURE GENRES ================= */
const isLead=t=>t&&(t.role==='hero'||t.role==='heroine');
function sigOf(t){if(!isLead(t))return null;if(!t.sig){const tw=TASTE[t.ind]||TASTE.bw,good=GEN.filter((g,i)=>tw[i]>=1),pool=good.length?good:GEN;const base=['act','rom','fam','com'].filter(g=>tw[GEN.findIndex(x=>x.id===g)]>=0);t.sig=R()<.5&&base.length?pick(base):pick(R()<.75?pool:GEN).id}if(!gG(t.sig))t.sig='act';return t.sig}
const sigKnown=t=>!(t.own&&!t.films);
const sigTxt=t=>isLead(t)?(sigKnown(t)?gG(sigOf(t)).n:'not known yet'):'';
const rostered=t=>!!(t&&t.rost&&t.rost.until>=S.yr);
function rFee(t,tier){return rostered(t)?0:fee(t,tier)}
const rosterCap=()=>[2,3,4,6,8,10,12][(S.lvl||1)-1];
const roster=()=>S.tal.filter(rostered);
function salaryFor(t,yrs){return fee(t,Math.min(3,S.office))*1.4*(yrs>=5?.85:yrs>=3?.92:1)}
function sigQ(p){let q=0;['hero','heroine','hero2','heroine2'].forEach(r=>{const t=gTal(p.cast[r]);if(!t)return;const s=sigOf(t);if(s===p.gen)q+=r.endsWith('2')?.15:.3;else if(p.gen2&&s===p.gen2)q+=.12});return q}
function sigH(p){let h=1;['hero','heroine'].forEach(r=>{const t=gTal(p.cast[r]);if(t&&sigOf(t)===p.gen)h*=1.06});return h}
function rosterTick(){const bill=roster().reduce((a,t)=>a+t.rost.sal,0)/52;if(bill){S.cash-=bill;led('sal',-bill)}return bill}
function rosterYear(){S.tal.forEach(t=>{if(t.rost&&t.rost.until<S.yr){UI.queue.push({k:'renew',id:t.id});t.rost.exp=1}else if(rostered(t))t.loy=clamp(loy(t)+4,0,100)})}
function signStar(t,yrs){if(roster().length>=rosterCap())return toast('Your roster is full ('+rosterCap()+' stars). Move up a studio level or let someone go.');if(!canHire(t)&&!(t.con>=S.yr))return toast(t.n+' only signs with studios of fame '+needFame(t)+' or more.');
 const sal=salaryFor(t,yrs);t.rost={until:S.yr+yrs-1,sal,start:S.yr};t.con=S.yr+yrs-1;t.loy=clamp(loy(t)+10,0,100);news(t.n+' signs a '+yrs+'-year deal with '+S.name+' for '+cr(sal)+' a year.');save();return 1}
function fireStar(t){if(!rostered(t))return;const left=t.rost.until-S.yr+1,sev=t.rost.sal*left*.5;S.cash-=sev;led('sal',-sev);const fav=t.sp>=7||tFans(t)>=60;S.fame=clamp(S.fame-(fav?2:.5),0,100);t.loy=0;t.rost=null;t.con=0;
 let msg='You pay '+cr(sev)+' to end the contract.';if(fav)msg+=' Fans are angry. Your studio loses some fame.';if(R()<.4){t.away=S.yr;msg+=' '+pick(S.rivals).n+' signs '+t.n+' straight away.'}news(t.n+' is fired by '+S.name+'. '+(fav?'Fans are not happy.':'The industry shrugs.'));save();return msg}
function form(t){const fs=(t.hist||[]).map(id=>S.films.find(f=>f.id===id)).filter(f=>f&&f.final).slice(-3);return fs.map(f=>f.v>=3?'🟢':f.v>=2?'🟡':'🔴').join('')||'—'}
function rosterCard(){const r=roster(),bill=r.reduce((a,t)=>a+t.rost.sal,0);
 return `<div class="card"><div class="row"><h3 style="flex:1">Your roster</h3><span class="tag ${r.length>=rosterCap()?'r':'y'}">${r.length} of ${rosterCap()} signed</span></div>
 <p class="sub" style="margin:0">Signed stars work in your films for no fee, are always available, and rivals can't take them. You pay their salary every month, even when they're idle.</p>
 ${r.length?`<div class="ppl">${r.map(t=>`<button class="pp" data-a="prof" data-v="${t.id}"><div class="av" style="background:${t.col}">${face(t)}</div><div><b>${esc(t.n)}</b><small>⭐ ${sigTxt(t)} · until ${t.rost.until} · form ${form(t)}</small></div><div class="fee">${cr(t.rost.sal)}/yr</div></button>`).join('')}</div><div class="kv"><span>Salary bill</span><b class="neg">${cr(bill)} a year</b></div>`:'<p class="sub">Open any hero or heroine below and tap "Sign to your studio".</p>'}</div>`}
function rosterBtns(t){if(!isLead(t))return '';if(rostered(t))return `<div class="card"><div class="kv"><span>Contract</span><b>Signed till ${t.rost.until} · ${cr(t.rost.sal)}/yr</b></div><button class="btn alt" style="color:var(--bad)" data-a="fire" data-v="${t.id}">Fire ${esc(t.n.split(' ')[0])}</button></div>`;
 if(t.away>=S.yr)return '';return `<button class="btn" data-a="sign" data-v="${t.id}">✍️ Sign to your studio</button>`}
function shSign(s){const t=gTal(s.id);if(!t)return '<button class="btn" data-a="close">Close</button>';
 return `<div class="row"><h2 style="flex:1">Sign ${esc(t.n)}</h2><button class="btn alt" data-a="close">✕</button></div><div class="row"><div class="av" style="background:${t.col};width:72px;height:72px">${face(t,72)}</div><div style="flex:1"><b>⭐ Signature: ${sigTxt(t)}</b><br><small class="sub">${starTxt(t.sp)} · skill ${t.own&&!t.films?'?':t.sk} · age ${S.yr-t.born}</small></div></div>
 <p class="sub">No fee for any film while signed, even big-budget ones. Longer deals get a lower yearly salary. Roster: ${roster().length} of ${rosterCap()}.</p>
 <div class="ppl">${[1,3,5].map(y=>`<button class="btn ${y===3?'':'alt'}" data-a="signgo" data-v="${y}">${y} year${y>1?'s':''}: ${cr(salaryFor(t,y))} a year</button>`).join('')}</div>`}
function shFire(s){const t=gTal(s.id);if(!t||!rostered(t))return '<button class="btn" data-a="close">Close</button>';if(s.res)return `<h2>${esc(t.n)}</h2><div class="note">${esc(s.res)}</div><button class="btn" data-a="close">OK</button>`;const left=t.rost.until-S.yr+1,sev=t.rost.sal*left*.5;
 return `<h2>Fire ${esc(t.n)}?</h2><p>You must pay ${cr(sev)} to end the contract (half the remaining salary). ${t.sp>=7||tFans(t)>=60?'They are a fan favourite, so your studio will lose some fame.':'They are not a big name, so few will notice.'} A rival may sign them straight away.</p><div class="btns"><button class="btn alt" data-a="close">Keep them</button><button class="btn rn" data-a="firego">Fire</button></div>`}
function shRenew(s){const t=gTal(s.id);if(!t)return '<button class="btn" data-a="close">OK</button>';if(s.res)return `<h2>${esc(t.n)}</h2><div class="note">${esc(s.res)}</div><button class="btn" data-a="close">OK</button>`;const old=t.rost?t.rost.sal:0,nw=salaryFor(t,3);
 return `<small class="sub">Contract ending</small><div class="row"><div class="av" style="background:${t.col};width:64px;height:64px">${face(t,64)}</div><h2 style="flex:1">${esc(t.n)} wants a new deal</h2></div><p>Their contract has ended. ${nw>old*1.1?'After their success they want more money.':nw<old*.9?'Their career has cooled, so they will sign for less.':'They ask for about the same.'}</p><div class="kv"><span>Old salary</span><b>${cr(old)}/yr</b></div><div class="kv"><span>New 3-year deal</span><b>${cr(nw)}/yr</b></div><div class="btns"><button class="btn alt" data-a="renew" data-v="0">Let them go</button><button class="btn" data-a="renew" data-v="1">Renew for 3 years</button></div>`}
function renewAct(s,yes){const t=gTal(s.id);if(!t)return;if(yes){t.rost=null;t.con=S.yr;const r=roster().length;if(r>=rosterCap()){s.res='Your roster is full, so the deal could not be signed.';return}signStar(t,3);s.res=t.n+' stays with you till '+(S.yr+2)+'.'}else{t.rost=null;t.con=0;t.loy=clamp(loy(t)-5,0,100);s.res=t.n+' is now a free agent.'}save()}
