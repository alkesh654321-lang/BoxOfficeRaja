/* =====================================================================
   v2.8 REAL TIME
   Time flows on its own: pause, normal, fast, very fast.
   It stops by itself whenever a window that needs you is open,
   or when the app is in the background.
   ===================================================================== */
const SPD=[0,20000,4000,1500];               // milliseconds per game week
const tri=x=>`<path d="M${x} 3 L${x+8} 9 L${x} 15Z"/>`;
const ICO=['<svg viewBox="0 0 18 18" width="16" height="16" fill="currentColor"><rect x="4" y="3" width="3.5" height="12" rx="1"/><rect x="10.5" y="3" width="3.5" height="12" rx="1"/></svg>',`<svg viewBox="0 0 18 18" width="16" height="16" fill="currentColor">${tri(5)}</svg>`,`<svg viewBox="0 0 22 18" width="20" height="16" fill="currentColor">${tri(2)+tri(11)}</svg>`,`<svg viewBox="0 0 30 18" width="26" height="16" fill="currentColor">${tri(1)+tri(10)+tri(19)}</svg>`];
const SPD_LBL=['Paused','Normal','Fast','Very fast'];
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const gDate=w=>{w=w||S.wk;const m=Math.floor(((w-1)%52)*12/52);return MON[m]+' · Year '+(Math.floor((w-1)/52)+1)};
const CLK={on:0,t:0,last:0,acc:0};
const clkBlocked=()=>!S||!!UI.sheet||document.hidden||!!document.getElementById('ss-splash');
function advanceWeek(){try{nextWeek()}catch(err){console.error(err);reportErr(err);try{save()}catch(_){}}render();if(UI.sheet&&QUEUE.length)UI.sheet=null;renderSheet();nextQueue();sfx('tick');weekFlash()}
function setSpeed(n){CLK.on=n;S.tspd=n;if(n)S.lastSpd=n;CLK.acc=0;CLK.last=performance.now();save();clkPaint()}
function clkPaint(){if(S&&S.sig){const n=QUEUE.length;sgCheck();if(QUEUE.length>n&&!UI.sheet)nextQueue()}document.querySelectorAll('[data-a=spd]').forEach(b=>b.classList.toggle('on',+b.dataset.v===CLK.on));const bar=$('wkbar');if(bar)bar.style.width=(CLK.on?Math.min(100,CLK.acc/SPD[CLK.on]*100):0)+'%';
 const st=$('clkst');if(st)st.textContent=!CLK.on?'Paused · tap play to start':clkBlocked()?'Waiting for your decision':''}
function clkLoop(now){const dt=Math.min(500,now-(CLK.last||now));CLK.last=now;
 if(CLK.on&&!clkBlocked()){CLK.acc+=dt;if(CLK.acc>=SPD[CLK.on]){CLK.acc=0;advanceWeek()}}
 const bar=$('wkbar');if(bar)bar.style.width=(CLK.on?Math.min(100,CLK.acc/SPD[CLK.on]*100):0)+'%';
 CLK.t=(CLK.t+1)%15;if(!CLK.t)clkPaint();requestAnimationFrame(clkLoop)}
requestAnimationFrame(clkLoop);
document.addEventListener('visibilitychange',()=>{CLK.last=performance.now();clkPaint()});
function vClock(){const on=CLK.on;return `<div class="clk"><div class="cbtn">${[0,1].map(n=>`<button data-a="spd" data-v="${n}" class="${on===n?'on':''}${!on&&n===1&&S.wk<6?' hint':''}" aria-label="${SPD_LBL[n]}">${ICO[n]}</button>`).join('')}</div></div>`}
function clkClick(a,v){if(a==='spd'){setSpeed(Math.min(1,+v));render();return 1}return 0}

function rt(n){const s=Math.round(n*SPD[1]/1000);if(s<60)return s+' sec';const m=Math.round(s/60);if(m<60)return m+' min';const h=Math.floor(m/60),r=m%60;return h+' h'+(r?' '+r+' min':'')}
const rtc=n=>`<span class="rt">⏱ ${rt(n)}</span>`;
const wkT=n=>n+' week'+(n!==1?'s':'');
const dur0=n=>n<=12?wkT(n):n<104?'about '+Math.round(n/4.33)+' months':'about '+(Math.round(n/52*2)/2)+' years';
const dur=n=>dur0(n)+' '+rtc(n);
