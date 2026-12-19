/* ================= v2.0: GUIDED FIRST FILM + FRANCHISES ================= */
// ---- guided first film: a coach line on every step and a "Pick for me" button ----
const guided=()=>!S.films.length&&!S.guideOff;
const COACH=['Your first film! Bollywood has the biggest audience. Pick a genre and a story that fit well, or tap ✨ and I will choose a safe, proven combination.',
 'Style: a balanced tone and a U/A certificate reach the widest audience. Leaving these as they are is a fine choice for a first film.',
 'Cast: big stars are out of reach for now. A good director and writer matter more than fame. Tap ✨ to hire the best team you can afford.',
 'Budget: every genre needs a different money mix. ✨ sets the right mix, sensible marketing and an early release so money comes in quickly.'];
function coachBar(st){if(!guided())return '';return `<div class="coach"><div class="coach-t"><b>🎬 Director's tip</b><span>${COACH[st]}</span></div><div class="row" style="gap:8px;margin-top:8px"><button class="btn" style="flex:1;padding:9px" data-a="gpick">✨ Pick for me</button><button class="btn alt" style="padding:9px 12px" data-a="goff">I know how to play</button></div></div>`}
function gpick(s){const p=s.p,st=s.st;
 if(st===0){if(!S.un.ind.includes(p.ind))p.ind='bw';// a good, safe choice (not always the very best: discovering the best combos is the fun of the game)
  const gs=S.un.gen.slice().sort((a,b)=>fitIG(p.ind,b)-fitIG(p.ind,a));const bg=pick(gs.slice(0,2));p.gen=bg;
  const ts=S.un.top.filter(t=>fitTG(t,bg)>=0).sort((a,b)=>fitTG(b,bg)-fitTG(a,bg));p.top=pick(ts.slice(0,3).length?ts.slice(0,3):S.un.top);
  if(!p.title.trim()){let t,n=0;do{t=pick(TW[p.gen]);n++}while(S.films.some(f=>f.title===t)&&n<20);p.title=t}}
 else if(st===1){p.tone='bal';p.cert='UA';p.ing=[]}
 else if(st===2){const budget=S.cash*.5;let spent=0;const W={dir:1.6,writer:1.4,hero:1,heroine:1,music:1.1,cine:.9};
  ['dir','writer','hero','heroine','music','cine'].forEach(r=>{const L=castList(r,p).filter(t=>canHire(t)&&!(typeof isBusy==='function'&&isBusy(t))&&!Object.values(p.cast).includes(t.id));const left=(budget-spent)/(6-Object.keys(p.cast).length||1);
   const ok=L.filter(t=>fee(t,p.tier)<=Math.max(left*1.3,.02)).sort((a,b)=>(b.sk+(b.sp||0)*.3)-(a.sk+(a.sp||0)*.3));const t=ok[0]||L.sort((a,b)=>fee(a,p.tier)-fee(b,p.tier))[0];if(t){p.cast[r]=t.id;spent+=fee(t,p.tier)}})}
 else{p.tier=0;p.alloc=gG(p.gen).mix.map(m=>Math.max(5,Math.round(m*100+rnd(-9,9))));p.mkt=1;p.hold=0}
 renderSheet()}
// ---- franchises: Part 2, 3, 4… each carries the last part's success, but audiences tire of too many ----
function seqHype(p){if(!p.seq)return 1;const base=1.2+.1*(p.parentV==null?4:p.parentV),decay=Math.pow(.88,Math.max(0,(p.part||2)-2));return Math.max(1.05,base*decay)}
function seqQ(p){return p.seq?-.25*Math.max(1,(p.part||2)-1):0}
function frName(f){return f.title.replace(/ (\d+|Returns|Reloaded|Again)$/,'')}
function franchises(){const m={};S.films.forEach(f=>{const r=f.fr||(S.films.some(x=>x.fr===f.id)?f.id:null);if(!r)return;(m[r]=m[r]||[]).push(f)});
 return Object.entries(m).map(([r,fl])=>{fl.sort((a,b)=>(a.part||1)-(b.part||1));return {root:r,name:frName(fl[0]),films:fl,gross:fl.reduce((a,f)=>a+f.gross,0),best:Math.max(...fl.map(f=>f.v||0))}}).filter(x=>x.films.length>1).sort((a,b)=>b.gross-a.gross)}
function frCard(){const F=franchises();if(!F.length)return '';return `<div class="card"><h3>🎞️ Your franchises</h3><p class="sub">Each new part opens bigger if the last one did well, but audiences tire after a few.</p>${F.slice(0,6).map(x=>`<div class="kv"><span><b>${esc(x.name)}</b> · ${x.films.length} parts<br><small class="sub">${x.films.map(f=>VERD[f.v]||'Running').join(' → ')}</small></span><b>${cr(x.gross)}</b></div>`).join('')}</div>`}

/* ---- release calendar and box-office clashes ---- */
const POWN=['','Small','Big','💥 Mega'];
const poss=n=>n+(/s$/.test(n)?"'":"'s");
const cal=()=>S.cal||(S.cal=[]);
function rivalWeek(){const C=cal(),now=aw();S.cal=C.filter(e=>e.wk>=now-2);
 // rivals announce films 6–16 weeks ahead; they love festival dates
 if(S.cal.filter(e=>e.wk>now).length<6&&R()<.35){let wk=now+Math.round(rnd(6,16));const fw=FEST.map(f=>{let d=f[0]-((wk-1)%52+1);return d}).find(d=>Math.abs(d)<=1);const isF=fw!=null&&R()<.55;if(isF)wk+=fw;
  const rv=pick(S.rivals),pow=isF?(R()<.35?3:2):(R()<.12?3:R()<.45?2:1);if(!S.cal.some(e=>e.wk===wk&&e.n===rv.n)){S.cal.push({n:rv.n,t:pick(RIV_T),wk,pow,fest:isF});if(pow>=2)news(rv.n+' announces '+POWN[pow].replace('💥 ','').toLowerCase()+' film '+S.cal[S.cal.length-1].t+' for week '+(((wk-1)%52)+1)+'.')}}
 S.cal.filter(e=>e.wk===now).forEach(e=>news(poss(e.n)+' '+e.t+' opens this Friday.'))}
function calAt(w){return cal().filter(e=>e.wk===w)}
const rivStr=e=>(.6+.55*e.pow)*(e.r==null?(e.r=rnd(.85,1.2)):e.r);
function hypeEst(p){const h=gTal(p.cast.hero),r=gTal(p.cast.heroine),star=((h?h.sp:3)*.6+(r?r.sp:3)*.4)/10;return (.45+star*1.25)*MKT[p.mkt].h*(p.mods?p.mods.h:1)*seqHype(p)*(.85+S.fame/400)}
function clashGate(p){if(p.dto||p.excl==='app'||p.excl==='tv')return false;if(p.relAfter&&aw()<p.relAfter){p.waiting=1;return true}
 if(p.clashOK)return false;const big=calAt(aw()).filter(e=>e.pow>=2).sort((a,b)=>b.pow-a.pow)[0];if(!big)return false;
 if(hypeEst(p)>rivStr(big)*1.6){big.wk+=2;news(big.n+' blinks! Afraid of '+p.title+', it moves '+big.t+' two weeks later.');toast('😎 '+big.n+' moved its film away from yours!');return false}
 if(!p.clashAsk){p.clashAsk=1;UI.queue.push({k:'clash',id:p.id})}p.waiting=1;return true}
function clashDo(s,fight){const p=S.prods.find(x=>x.id===s.id);if(!p)return;s.done=1;
 if(fight){p.clashOK=1;p.waiting=0;news(S.name+' refuses to move! '+p.title+' will go head-to-head this Friday.');const f=release(p);UI.queue.push({k:'rel',id:f.id});if(f.satOff)UI.queue.push({k:'tvr',id:f.id})}
 else{let w=aw()+1;while(calAt(w).some(e=>e.pow>=2)&&w<aw()+4)w++;p.relAfter=w;p.mods.h*=Math.pow(.96,w-aw());p.clashOK=1;news(p.title+' moves to week '+(((w-1)%52)+1)+' to avoid a box-office clash.')}}
function shClash(s){const p=S.prods.find(x=>x.id===s.id);if(!p)return '<button class="btn" data-a="close">OK</button>';const e=calAt(aw()).filter(x=>x.pow>=2).sort((a,b)=>b.pow-a.pow)[0]||{n:'A rival',t:'a big film',pow:2};
 const mine=hypeEst(p),theirs=rivStr(e),edge=mine/theirs,odds=edge>1.25?'You are the favourite':edge>.9?'Too close to call':'They are the favourite';
 return `<div class="mq"><div class="mqi"><small style="color:var(--mu)">Box-office clash this Friday</small><div class="vd v2">⚔️ ${esc(p.title)} vs ${esc(e.t)}</div><div>${esc(e.n)} · ${POWN[e.pow]} film${e.fest?' · festival week':''}</div></div></div>
 <div class="kv"><span>Buzz for your film</span><b>${'★'.repeat(clamp(Math.round(mine*2),1,5))}</b></div><div class="kv"><span>Buzz for theirs</span><b>${'★'.repeat(clamp(Math.round(theirs*2),1,5))}</b></div><div class="kv"><span>Trade experts say</span><b style="color:var(--gd2)">${odds}</b></div>
 <p class="sub">Fight: both films split the crowd. Win and you grab the headlines and fame; lose and your opening suffers badly. Postpone: release a week or two later; you lose a little buzz.</p>
 <div class="btns"><button class="btn" data-a="clfight">⚔️ Fight this Friday</button><button class="btn alt" data-a="cldodge">Postpone</button></div>`}
// result of a clash, used inside release(): same week = head-to-head, previous week = leftover competition
function clashFx(p,H){let m=1,who=null,won=null;calAt(aw()).forEach(e=>{const w=H*rnd(.85,1.15)>rivStr(e);m*=w?1-.05*e.pow:1-.15*e.pow;if(!who||e.pow>=2){who=poss(e.n)+' '+e.t;won=w}});
 calAt(aw()-1).forEach(e=>m*=1-.05*e.pow);return {m,who,won}}
function calCard(){const now=aw(),up=cal().filter(e=>e.wk>=now&&e.wk<now+16).sort((a,b)=>a.wk-b.wk),mine=S.prods.map(p=>({t:p.title,wk:p.relAfter||now+Math.max(0,p.wks-p.done),hold:p.hold}));
 if(!up.length&&!mine.length)return '';const wl=w=>{const d=w-now;return d<=0?'This Friday':d===1?'Next Friday':'In '+d+' weeks'};
 const rows=up.map(e=>({wk:e.wk,h:`<div class="kv"><span><b>${esc(e.t)}</b> · ${esc(e.n)}<br><small class="sub">${wl(e.wk)}${e.fest?' · festival':''}</small></span><b class="${e.pow>=3?'neg':''}">${POWN[e.pow]}</b></div>`})).concat(mine.map(m=>({wk:m.wk,h:`<div class="kv"><span><b style="color:var(--gd2)">${esc(m.t)}</b> · your film<br><small class="sub">${m.hold?'Waiting for a festival':'Ready '+wl(m.wk).replace(/^\w/,c=>c.toLowerCase())}</small></span><b>🎬</b></div>`}))).sort((a,b)=>a.wk-b.wk);
 return `<div class="card"><h3>📅 Release calendar</h3><p class="sub">Rival films coming up. Big and mega films take crowds from anything opening the same week. Plan your Fridays.</p>${rows.slice(0,8).map(r=>r.h).join('')}</div>`}

/* ---- shareable poster card (WhatsApp etc.) ---- */
function svgImg(svg){return new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.includes('xmlns')?svg:svg.replace('<svg','<svg xmlns="http://www.w3.org/2000/svg"'))})}
async function shareCard(f){const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),g=gG(f.gen),ser="'Noto Serif Display',Georgia,serif",sans="system-ui,Roboto,sans-serif";
 let gr=x.createLinearGradient(0,0,W*.4,H);gr.addColorStop(0,g.col[0]);gr.addColorStop(.95,'#120A24');x.fillStyle=gr;x.fillRect(0,0,W,H);
 let rg=x.createRadialGradient(W/2,420,10,W/2,420,520);rg.addColorStop(0,g.col[1]);rg.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=rg;x.fillRect(0,0,W,H);
 // marquee bulbs
 x.fillStyle='#FFE29A';for(let i=0;i<W;i+=40){x.beginPath();x.arc(i+20,22,7,0,7);x.fill();x.beginPath();x.arc(i+20,H-22,7,0,7);x.fill()}
 // faces
 const hh=[gTal((f.cast||{}).hero),gTal((f.cast||{}).heroine)].filter(Boolean);const imgs=await Promise.all(hh.map(t=>svgImg(face(t,300))));
 imgs.forEach((im,i)=>{if(!im)return;const cx=imgs.length>1?W/2+(i?170:-170):W/2;x.save();x.beginPath();x.arc(cx,420,170,0,7);x.closePath();x.fillStyle=hh[i].col||'#3B2766';x.fill();x.clip();x.drawImage(im,cx-170,250,340,340);x.restore();x.lineWidth=10;x.strokeStyle='#F2C94C';x.beginPath();x.arc(cx,420,170,0,7);x.stroke()});
 const T=f.title.length>16?86:110;x.textAlign='center';x.fillStyle='#FFF4E0';x.font=`italic 700 ${T}px ${ser}`;x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=24;x.fillText(f.title,W/2,720);x.shadowBlur=0;
 x.font=`600 34px ${sans}`;x.fillStyle='#E6DCF2';x.fillText(gI(f.ind).n+' · '+genName(f.gen,f.gen2)+' · '+f.yr,W/2,780);
 // verdict plate
 x.fillStyle='rgba(18,10,36,.78)';x.strokeStyle='#F2C94C';x.lineWidth=4;const py=840,ph=250;x.beginPath();x.roundRect?x.roundRect(90,py,W-180,ph,28):x.rect(90,py,W-180,ph);x.fill();x.stroke();
 x.fillStyle='#F2C94C';x.font=`italic 700 92px ${ser}`;x.fillText(VERD[f.v]||'Now showing',W/2,py+110);
 x.fillStyle='#FFF4E0';x.font=`700 60px ${sans}`;x.fillText(cr(f.gross)+' box office',W/2,py+195);
 x.font=`500 34px ${sans}`;x.fillStyle='#B9A9DA';x.fillText(S.name+(f.part>1?' · Part '+f.part:'')+(f.clashWon?' · won the clash ⚔️':''),W/2,1160);
 x.fillStyle='#F2C94C';x.font=`italic 700 54px ${ser}`;x.fillText('Friday Release',W/2,1250);x.font=`600 22px ${sans}`;x.fillStyle='#FFE29A';x.fillText('S T U D I O   E M P I R E',W/2,1288);
 return c.toDataURL('image/png')}
async function shareFilm(id){const f=S.films.find(x=>x.id===id);if(!f)return;toast('Making your poster…');let url;try{url=await shareCard(f)}catch(e){return toast('Could not make the poster.')}
 const txt=f.title+' is a '+(VERD[f.v]||'hit')+'! '+cr(f.gross)+' at the box office in my studio '+S.name+'. 🎬 #FridayRelease';
 try{if(window.RajaShare){RajaShare.image(url.split(',')[1],txt);return}}catch(e){}
 try{const blob=await (await fetch(url)).blob(),file=new File([blob],'friday-release.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],text:txt});return}}catch(e){}
 UI.sheet={k:'shareimg',url,txt};renderSheet()}
function shShareimg(s){return `<h2>Your poster</h2><img src="${s.url}" alt="Poster card" style="width:100%;border-radius:14px;display:block"><p class="sub">Long-press the image to save or share it.</p><a class="btn" href="${s.url}" download="friday-release.png" style="text-decoration:none;text-align:center">Download</a><button class="btn alt" data-a="close" style="margin-top:8px">Close</button>`}
