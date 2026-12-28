/* =====================================================================
   v2.9 CREWS WORK WHILE YOU'RE AWAY
   Close the game and your renovations and building sites carry on in
   real time (10 seconds = 1 week of work). Building bills are still paid.
   The market, rivals and buyers wait for you.
   ===================================================================== */
setTimeout(()=>Object.assign(BW,{community:230,stadium:240,sky:52}),0);
const _saveA=save;save=function(){if(S)S.ts=Date.now();_saveA()};
function awayCatchUp(){if(!S||!S.ts)return;const sec=(Date.now()-S.ts)/1000;if(sec<45){S.ts=Date.now();return}
 const W=Math.min(Math.floor(sec/(SPD[1]/1000)),2*8640);if(W<1)return;const R0=[],before={};
 S.owned.filter(h=>h.state==='reno').forEach(h=>before['h'+h.id]=h.left);S.dev.filter(d=>d.state==='build').forEach(d=>before['d'+d.id]=d.prog);
 S.offline=1;try{
  S.owned.filter(h=>h.state==='reno').forEach(h=>{let n=0;while(h.state==='reno'&&n<W){renoTick(h);n++}
   R0.push(h.state==='reno'?{ic:'🔨',t:h.addr+': '+wkT(h.left)+' of work left',s:rt(h.left)+' to go'}:{ic:'✨',t:h.addr+': renovation finished!',s:'The big reveal is waiting.',ok:1})});
  S.dev.filter(d=>d.state==='build').forEach(d=>{const p0=d.prog;let n=0;while(d.state==='build'&&n<W){const was=d.prog;buildTick(d);n++;if(d.state==='build'&&d.prog===was)break}
   const T=gBT(d.t);R0.push(d.state!=='build'?{ic:'🎉',t:'Your '+T.n.toLowerCase()+' at '+d.addr+' is finished!',s:'Worth about '+money(devValue(d))+'.',ok:1}:d.pause?{ic:'⏸️',t:T.n+' at '+d.addr+': paused for cash',s:'Progress '+Math.round(p0/d.wk*100)+'% → '+Math.round(d.prog/d.wk*100)+'%. Add cash to restart.'}:{ic:'🏗️',t:T.n+' at '+d.addr,s:Math.round(p0/d.wk*100)+'% → '+Math.round(d.prog/d.wk*100)+'% · '+rt(d.wk-d.prog)+' to go'})})
  const cap=rentCap(),rw=Math.min(W,cap),rh=S.owned.filter(h=>h.state==='rent'),rd=S.dev.filter(d=>d.state==='rent'),rl=S.lmk||[];let got=0;
  rh.forEach(h=>{const a=h.rent*rw;got+=a;h.earned=(h.earned||0)+a});rd.forEach(d=>{const a=devInc(d)*rw;got+=a;d.earned=(d.earned||0)+a});rl.forEach(x=>{const a=lmkInc(x)*rw;got+=a;x.earned=(x.earned||0)+a});SIG.forEach(g=>{if(sgDone(g.k)){const a=sgInc(g)*rw;got+=a;sgS(g.k).earned=(sgS(g.k).earned||0)+a}});
  if(got>0){got=Math.round(got);S.cash+=got;const n=rh.length+rd.length+rl.length;R0.unshift({ic:'💰',t:'Rent collected: '+money(got,false),s:wkT(rw)+' of rent from '+n+' propert'+(n>1?'ies':'y')+(W>cap?'. That\'s the most you can collect while away'+(st('mgr')<3?'. A better property manager raises the limit.':'.'):'.'),ok:1})}
 const wkCost=Math.round(S.debt*eRate()/52)+salaries(),cost=Math.round(wkCost*rw);if(cost>0){S.cash-=cost;R0.push({ic:'🧾',t:'Interest and wages: −'+money(cost,false),s:'Paid for '+wkT(rw)+' while you were away'+(W>rw?'. Costs stop after that, the same limit as rent.':'.'),ok:0})}
 }catch(e){console.error(e);reportErr(e)}S.offline=0;S.ts=Date.now();sgCheck();save();
 if(R0.length){queue({k:'away',mins:Math.round(sec/60),items:R0});const i=QUEUE.findIndex(q=>q.k==='away');if(i>0)QUEUE.unshift(QUEUE.splice(i,1)[0])}}
const rentCap=()=>[26,39,52,78][st('mgr')];
function awayTxt(m){if(m<60)return m+' minute'+(m!==1?'s':'');if(m<1440){const h=Math.round(m/6)/10;return h+' hour'+(h!==1?'s':'')}const d=Math.round(m/144)/10;return d+' day'+(d!==1?'s':'')}
function shAway(s){return `<div class="center"><div style="font-size:52px">👋</div><h2>Welcome back!</h2><p class="sub">You were away ${awayTxt(s.mins)}. Your crews kept working and your tenants kept paying.</p></div><div class="card">${s.items.map(x=>`<div class="vw"><span>${x.ic}</span><small><b class="${x.ok?'pos':''}">${esc(x.t)}</b><br>${esc(x.s)}</small></div>`).join('')}</div><p class="sub center">The market, rivals and buyers waited for you. They only move while you play. Rent is collected for up to ${wkT(rentCap())} while you're away.</p><button class="btn go" data-a="close">Let's go</button>`}
document.addEventListener('visibilitychange',()=>{if(!S)return;if(document.hidden){save()}else{awayCatchUp();render();if(!UI.sheet)nextQueue()}});
window.addEventListener('pagehide',()=>{try{save()}catch(e){}});
