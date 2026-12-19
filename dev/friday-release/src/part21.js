
/* ================= V2.5: CELEBRATIONS (fireworks, confetti, coin shower, Housefull) ================= */
const FX={c:null,x:null,p:[],raf:0,dpr:1};
const fxCalm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function fxCanvas(){if(FX.c&&FX.c.isConnected)return;const c=document.createElement('canvas');c.id='fxc';c.setAttribute('aria-hidden','true');
 c.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2147482000';document.body.appendChild(c);FX.c=c;FX.x=c.getContext('2d');fxSize()}
function fxSize(){if(!FX.c)return;FX.dpr=Math.min(2,devicePixelRatio||1);FX.c.width=innerWidth*FX.dpr;FX.c.height=innerHeight*FX.dpr;FX.x.setTransform(FX.dpr,0,0,FX.dpr,0,0)}
addEventListener('resize',fxSize);
function fxLoop(){const x=FX.x,W=innerWidth,H=innerHeight;x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';
 const add=[];
 FX.p=FX.p.filter(p=>{p.t++;p.px=p.x;p.py=p.y;p.vy+=p.g;p.vx*=p.dr;p.vy*=p.dr;p.x+=p.vx;p.y+=p.vy;
  if(p.k==='rocket'){x.strokeStyle='rgba(255,230,170,.9)';x.lineWidth=2;x.beginPath();x.moveTo(p.px,p.py+6);x.lineTo(p.x,p.y);x.stroke();
   if(p.vy>=-1.2||p.t>p.life){burst(p.x,p.y,p.n,p.cols,add);fxPop(p.n);return false}return true}
  const a=Math.max(0,1-p.t/p.life);if(a<=0||p.y>H+40)return false;
  if(p.k==='spark'){x.strokeStyle=p.c;x.globalAlpha=a*.35;x.lineWidth=p.w*3;x.beginPath();x.moveTo(p.px-p.vx*2,p.py-p.vy*2);x.lineTo(p.x,p.y);x.stroke();x.globalAlpha=a;x.lineWidth=p.w;x.beginPath();x.moveTo(p.px-p.vx,p.py-p.vy);x.lineTo(p.x,p.y);x.stroke();
   if(p.tw&&Math.random()<.3){x.fillStyle='#fff';x.fillRect(p.x-1,p.y-1,2,2)}}
  else{x.globalCompositeOperation='source-over';x.globalAlpha=Math.min(1,a*1.6);x.save();x.translate(p.x,p.y);p.r+=p.vr;x.rotate(p.r);
   if(p.k==='coin'){const s=Math.abs(Math.cos(p.t*.15));x.fillStyle='#F2C94C';x.beginPath();x.ellipse(0,0,8*s+1,8,0,0,7);x.fill();x.strokeStyle='#A8741A';x.lineWidth=1.5;x.stroke();
    if(s>.5){x.fillStyle='#A8741A';x.font='bold 10px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('₹',0,1)}}
   else{x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h*Math.abs(Math.cos(p.t*.12)))}
   x.restore();x.globalCompositeOperation='lighter'}
  x.globalAlpha=1;return true});
 FX.p.push(...add);
 if(FX.p.length)FX.raf=requestAnimationFrame(fxLoop);else{FX.raf=0;x.clearRect(0,0,W,H)}}
function fxGo(){fxCanvas();if(!FX.raf)FX.raf=requestAnimationFrame(fxLoop)}
function burst(x,y,n,cols,out){const ring=Math.random()<.35;for(let i=0;i<n;i++){const a=Math.PI*2*i/n+Math.random()*.2,s=ring?4.2+Math.random()*.3:Math.random()*4.6+.8;
 out.push({k:'spark',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,g:.045,dr:.985,t:0,life:65+Math.random()*35,c:cols[i%cols.length],w:Math.random()<.2?3:2.2,tw:Math.random()<.4})}}
function rocket(cols,n){const W=innerWidth,H=innerHeight;const ty=H*(.12+Math.random()*.33),d=H+10-ty;FX.p.push({k:'rocket',x:W*(.15+Math.random()*.7),y:H+10,vx:(Math.random()-.5)*1.2,vy:-Math.sqrt(2*.11*d),g:.11,dr:1,t:0,life:200,n:n||70,cols})}
function fireworks(cols,count,gap){if(fxCalm())return;for(let i=0;i<count;i++)setTimeout(()=>{rocket(cols,60+Math.random()*50|0);fxGo()},i*(gap||420)+Math.random()*160)}
function confetti(cols,n){if(fxCalm())return;const W=innerWidth;for(let i=0;i<n;i++)FX.p.push({k:'conf',x:Math.random()*W,y:-20-Math.random()*200,vx:(Math.random()-.5)*2,vy:2+Math.random()*2.5,g:.03,dr:.99,t:0,life:200,c:cols[i%cols.length],w:6+Math.random()*4,h:9+Math.random()*6,r:Math.random()*6,vr:(Math.random()-.5)*.25});fxGo()}
function coinShower(n){if(fxCalm())return;const W=innerWidth;for(let i=0;i<n;i++)FX.p.push({k:'coin',x:Math.random()*W,y:-30-Math.random()*400,vx:(Math.random()-.5)*1.4,vy:2.5+Math.random()*3,g:.06,dr:.995,t:0,life:220,r:0,vr:0});fxGo()}
function housefull(txt){const d=document.createElement('div');d.className='hfs';d.setAttribute('role','status');d.textContent=txt||'HOUSEFULL';document.body.appendChild(d);setTimeout(()=>d.classList.add('out'),2300);setTimeout(()=>d.remove(),2900)}
function spotlights(){if(fxCalm())return;const d=document.createElement('div');d.className='spl';d.innerHTML='<i></i><i></i>';document.body.appendChild(d);setTimeout(()=>d.remove(),3400)}
/* sounds: pops, crowd cheer, dhol */
function noiseBuf(sec){const b=AC.createBuffer(1,AC.sampleRate*sec,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b}
let popN=0;function fxPop(n){if(!S||S.mute||!AC||AC.state!=='running'||popN>5)return;popN++;setTimeout(()=>popN--,300);try{const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf(.5);f.type='lowpass';f.frequency.value=900+n*6;g.gain.setValueAtTime(.18,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+.45);s.connect(f);f.connect(g);g.connect(AC.destination);s.start()}catch(e){}}
function cheer(sec){if(!S||S.mute||!AC||AC.state!=='running')return;try{const t=AC.currentTime,s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=noiseBuf(sec);f.type='bandpass';f.frequency.value=1300;f.Q.value=.6;
 g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.12,t+.35);g.gain.linearRampToValueAtTime(.08,t+sec*.6);g.gain.exponentialRampToValueAtTime(.001,t+sec);s.connect(f);f.connect(g);g.connect(AC.destination);s.start();
 [0,.25,.5,.62,.75,1,1.25,1.37,1.5].forEach((d,i)=>tone(i%3==2?110:70,d,.18,'sine',.35))}catch(e){}}
function celebrate(f){if(!f)return;const g=gG(f.gen)||{col:['#F2C94C','#fff']},cols=[g.col[0],g.col[1],'#F2C94C','#FFF6D8','#FF7A45'];
 if(f.v>=6){housefull('ALL-TIME BLOCKBUSTER');fireworks(cols,12,380);coinShower(70);confetti(cols,90);cheer(3.2);setTimeout(()=>fireworks(cols,6,250),4600)}
 else if(f.v>=5){housefull();fireworks(cols,8,420);coinShower(45);confetti(cols,60);cheer(2.6)}
 else if(f.v>=4){fireworks(cols,5,480);coinShower(25);cheer(1.8)}
 else if(f.v>=3){fireworks(cols,3,520);confetti(cols,40)}}
const _runReveal=runReveal;runReveal=function(){_runReveal();const s=UI.sheet;if(!s)return;
 if(s.k==='final'){const f=S.films.find(x=>x.id===s.id);clearTimeout(FX.t);FX.t=setTimeout(()=>celebrate(f),550)}
 else if(s.k==='awards'){clearTimeout(FX.t);FX.t=setTimeout(()=>{spotlights();confetti(['#F2C94C','#FFF6D8','#E8B04B','#C9A0FF'],80)},500)}};
(function(){const st=document.createElement('style');st.textContent=`
.hfs{position:fixed;left:50%;top:34%;z-index:2147482500;transform:translate(-50%,-50%) rotate(-10deg);font:900 clamp(30px,9vw,52px)/1 var(--dsp);letter-spacing:.06em;color:#E23B2E;background:rgba(255,246,226,.94);border:5px solid #E23B2E;outline:2px solid #E23B2E;outline-offset:4px;border-radius:10px;padding:10px 18px 6px;text-align:center;max-width:88vw;box-shadow:0 10px 40px rgba(0,0,0,.45);animation:hfs .42s cubic-bezier(.2,1.5,.4,1) both;pointer-events:none}
.hfs.out{transition:opacity .5s,transform .5s;opacity:0;transform:translate(-50%,-60%) rotate(-10deg) scale(.9)}
@keyframes hfs{from{transform:translate(-50%,-50%) rotate(-10deg) scale(3);opacity:0}}
.spl{position:fixed;inset:0;z-index:2147481900;pointer-events:none;overflow:hidden}
.spl i{position:absolute;bottom:-10%;width:60vw;height:140vh;background:linear-gradient(to top,rgba(255,236,170,.32),rgba(255,236,170,0) 85%);clip-path:polygon(45% 100%,55% 100%,100% 0,0 0);transform-origin:50% 100%;animation:spl 3.3s ease-in-out both}
.spl i:first-child{left:-10vw;--a:-28deg;--b:18deg}.spl i:last-child{right:-10vw;--a:28deg;--b:-18deg}
@keyframes spl{0%{opacity:0;transform:rotate(var(--a))}15%{opacity:1}50%{transform:rotate(var(--b))}85%{opacity:1}100%{opacity:0;transform:rotate(var(--a))}}
@media (prefers-reduced-motion:reduce){.hfs{animation:none}}`;document.head.appendChild(st)})();
