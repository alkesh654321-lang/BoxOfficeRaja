
/* ================= house art (front elevation, condition-aware) ================= */
function srand(seed){let s=seed%2147483647;if(s<=0)s+=2147483646;return()=>(s=s*16807%2147483647)/2147483647}
function mix(a,b,t){const p=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')}
function houseSVG(h,o){o=o||{};const c=o.c||h.c,q=o.q||h.q,sty=gST(h.sty),rnd=srand(h.seed||7),W=320,H=200,nb=gNB(h.nb);
 const avg=COMP.reduce((a,x)=>a+c[x.k],0)/COMP.length/100,paint=c.paint/100,roofC=c.roof/100,gard=c.garden/100,fnd=c.found/100;
 const night=o.night,skyTop=night?'#2B3A55':mix('#9FB3BF','#BFE0F0',avg),skyBot=night?'#4E5F7D':mix('#D9DCD6','#EAF6FA',avg);
 const ground=H-32,bw=W*sty.w*(sty.st===2?.78:.9),bx=(W-bw)/2+(sty.gar?-18:0),floorH=sty.st===2?52:60,bh=floorH*sty.st,by=ground-bh-(sty.stilt?16:0);
 const wall=mix('#9A968C',h.col,.35+.65*paint),trim=mix('#8C8A84',h.trim,.4+.6*paint),roofCol=mix('#6E6A64',h.rc,.5+.5*roofC);
 let s=`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(sty.n)} house"><defs><linearGradient id="sk${h.id}${o.k||''}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${skyTop}"/><stop offset="1" stop-color="${skyBot}"/></linearGradient></defs>`;
 s+=`<rect width="${W}" height="${H}" fill="url(#sk${h.id}${o.k||''})"/>`;
 // backdrop by neighborhood
 if(h.nb==='ocean'||sty.stilt)s+=`<rect y="${ground-34}" width="${W}" height="20" fill="${night?'#3D5878':'#7FB6C9'}"/><path d="M0 ${ground-24} q20 -4 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#fff" stroke-opacity=".5" fill="none"/>`;
 else if(h.nb==='lake')s+=`<path d="M0 ${ground-30} L60 ${ground-62} L120 ${ground-30} L190 ${ground-70} L260 ${ground-30} L320 ${ground-55} L320 ${ground-20} L0 ${ground-20}Z" fill="#A9BFB3" opacity=".7"/>`;
 else if(h.nb==='rust')s+=`<rect x="10" y="${ground-60}" width="26" height="40" fill="#A39A8E" opacity=".6"/><rect x="40" y="${ground-48}" width="40" height="28" fill="#B0A595" opacity=".55"/><rect x="250" y="${ground-75}" width="10" height="55" fill="#8E857A" opacity=".55"/>`;
 else s+=`<circle cx="30" cy="${ground-40}" r="22" fill="#9DB7A0" opacity=".6"/><circle cx="292" cy="${ground-44}" r="26" fill="#9DB7A0" opacity=".6"/>`;
 // lawn
 const lawn=mix('#B5A57A','#6FAE5E',gard);s+=`<rect y="${ground}" width="${W}" height="${H-ground}" fill="${lawn}"/>`;
 if(gard<.4)for(let i=0;i<18;i++){const x=rnd()*W,y=ground+4+rnd()*24;s+=`<path d="M${x} ${y} l-3 -7 M${x} ${y} l0 -9 M${x} ${y} l3 -6" stroke="#7D7A4A" stroke-width="1.4"/>`}
 s+=`<rect x="${bx+bw/2-14}" y="${ground}" width="28" height="${H-ground}" fill="${mix('#9B948A','#D8D2C6',gard)}"/>`;
 // stilts
 if(sty.stilt)for(let i=0;i<5;i++)s+=`<rect x="${bx+8+i*(bw-20)/4}" y="${ground-16}" width="6" height="16" fill="${trim}"/>`;
 // garage
 if(sty.gar){const gx=bx+bw,gw=W*.2,gh=floorH*.85;s+=`<rect x="${gx}" y="${ground-gh}" width="${gw}" height="${gh}" fill="${wall}" stroke="#00000022"/><rect x="${gx+8}" y="${ground-gh+16}" width="${gw-16}" height="${gh-16}" fill="${mix('#7C7A75','#EDEDEA',paint)}"/>`;for(let i=1;i<5;i++)s+=`<line x1="${gx+8}" x2="${gx+gw-8}" y1="${ground-gh+16+i*(gh-16)/5}" y2="${ground-gh+16+i*(gh-16)/5}" stroke="#00000022"/>`;s+=`<path d="M${gx-4} ${ground-gh} L${gx+gw+4} ${ground-gh} L${gx+gw} ${ground-gh-10} L${gx} ${ground-gh-10}Z" fill="${roofCol}"/>`}
 // turret
 if(sty.tur){const tx=bx+bw-34;s+=`<rect x="${tx}" y="${by-14}" width="34" height="${bh+14}" fill="${wall}" stroke="#00000022"/><path d="M${tx-4} ${by-14} L${tx+17} ${by-60} L${tx+38} ${by-14}Z" fill="${roofCol}"/>`}
 // body
 s+=`<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="${wall}" stroke="#00000026"/>`;
 // siding lines
 for(let y=by+8;y<by+bh;y+=8)s+=`<line x1="${bx}" x2="${bx+bw}" y1="${y}" y2="${y}" stroke="#00000010"/>`;
 // peeling paint
 if(paint<.45)for(let i=0;i<10;i++){const x=bx+rnd()*(bw-14),y=by+rnd()*(bh-10);s+=`<path d="M${x} ${y} q4 -3 8 0 q3 4 -2 6 q-5 1 -6 -6" fill="#B8B1A3" opacity="${.5+.4*(1-paint)}"/>`}
 // foundation crack + base
 s+=`<rect x="${bx-3}" y="${by+bh-6}" width="${bw+6}" height="6" fill="${mix('#7D766C','#A9A398',fnd)}"/>`;
 if(fnd<.45)s+=`<path d="M${bx+bw*.3} ${by+bh} l6 -12 l-4 -8 l7 -10 l-3 -9" stroke="#3B3833" stroke-width="1.6" fill="none"/>`;
 // roof
 const ov=10,top=sty.roof==='steep'?by-70:sty.roof==='gable'?by-46:sty.roof==='hip'?by-34:by-6;
 if(sty.roof==='flat'){s+=`<rect x="${bx-ov}" y="${by-10}" width="${bw+ov*2}" height="10" fill="${roofCol}"/>`}
 else if(sty.roof==='hip'){s+=`<path d="M${bx-ov} ${by} L${bx+bw*.25} ${top} L${bx+bw*.75} ${top} L${bx+bw+ov} ${by}Z" fill="${roofCol}"/>`}
 else s+=`<path d="M${bx-ov} ${by} L${bx+bw/2} ${top} L${bx+bw+ov} ${by}Z" fill="${roofCol}"/>`;
 if(sty.roof!=='flat'){for(let i=1;i<5;i++){const y=by-(by-top)*i/5;s+=`<line x1="${bx-ov+((by-y)/(by-top))*(sty.roof==='hip'?bw*.25+ov:bw/2+ov)}" x2="${bx+bw+ov-((by-y)/(by-top))*(sty.roof==='hip'?bw*.25+ov:bw/2+ov)}" y1="${y}" y2="${y}" stroke="#00000022"/>`}
  if(roofC<.5){for(let i=0;i<6;i++){const x=bx+bw*.15+rnd()*bw*.7,y=by-(by-top)*(.2+rnd()*.6);s+=`<rect x="${x}" y="${y}" width="9" height="5" fill="#2C2A27" opacity=".55"/>`}
   if(roofC<.3)s+=`<path d="M${bx+bw*.55} ${by-(by-top)*.65} l26 8 l-6 18 l-28 -6Z" fill="#2F6FB0" opacity=".85"/>`}}
 if(sty.chim)s+=`<rect x="${bx+bw*.72}" y="${Math.min(top+12,by-22)}" width="14" height="${sty.roof==='flat'?20:30}" fill="${mix('#7B6F66','#9E5A44',.4+.6*roofC)}"/>`;
 if(q.roof===2&&sty.roof!=='flat')s+=`<path d="M${bx+bw*.15} ${by-6} L${bx+bw*.32} ${by-(by-top)*.6} L${bx+bw*.45} ${by-(by-top)*.6} L${bx+bw*.38} ${by-6}Z" fill="#26364A" stroke="#8FB0D0" stroke-width="1"/>`;
 // windows
 const cols=Math.max(2,Math.round(bw/48)),wy=[];for(let f=0;f<sty.st;f++)wy.push(by+f*floorH+12);
 const board=avg<.3,lit=night||avg>.75;
 wy.forEach((y,f)=>{for(let i=0;i<cols;i++){const x=bx+(i+.5)*bw/cols-11;if(f===sty.st-1&&i===Math.floor(cols/2))continue;
  s+=`<rect x="${x-2}" y="${y-2}" width="26" height="${floorH-26}" fill="${trim}"/><rect x="${x}" y="${y}" width="22" height="${floorH-30}" fill="${lit?'#FCE7A8':mix('#5C6870','#AFCFE0',avg)}"/>`;
  if(board&&rnd()<.6)s+=`<rect x="${x-3}" y="${y+5}" width="28" height="6" fill="#9C8664" transform="rotate(${rnd()*16-8} ${x+11} ${y+8})"/><rect x="${x-3}" y="${y+15}" width="28" height="6" fill="#8E7A58" transform="rotate(${rnd()*16-8} ${x+11} ${y+18})"/>`;
  else if(avg<.45&&rnd()<.3)s+=`<path d="M${x+4} ${y+3} l6 9 l-3 5 l8 4" stroke="#fff" stroke-width="1.2" fill="none"/>`;
  else s+=`<line x1="${x+11}" x2="${x+11}" y1="${y}" y2="${y+floorH-30}" stroke="${trim}" stroke-width="1.5"/>`}});
 // door + porch
 const dx=bx+bw/2-12,dy=ground-(sty.stilt?16:0)-40;
 if(sty.porch)s+=`<rect x="${bx+bw*.18}" y="${dy-10}" width="${bw*.64}" height="6" fill="${trim}"/><rect x="${bx+bw*.2}" y="${dy-4}" width="4" height="44" fill="${trim}"/><rect x="${bx+bw*.78}" y="${dy-4}" width="4" height="44" fill="${trim}"/>`;
 s+=`<rect x="${dx-3}" y="${dy-3}" width="30" height="43" fill="${trim}"/><rect x="${dx}" y="${dy}" width="24" height="40" fill="${mix('#5A5048',q.paint>0?'#8E2F2A':'#6B4A33',.4+.6*paint)}"/><circle cx="${dx+19}" cy="${dy+22}" r="1.8" fill="#E7C66B"/>`;
 if(sty.stilt)s+=`<rect x="${dx-6}" y="${ground-16}" width="36" height="4" fill="${trim}"/>`;
 // garden
 if(gard>.7){s+=`<ellipse cx="${bx+16}" cy="${ground+2}" rx="18" ry="11" fill="#3F8A4A"/><ellipse cx="${bx+bw-14}" cy="${ground+2}" rx="16" ry="10" fill="#3F8A4A"/>`;for(let i=0;i<8;i++)s+=`<circle cx="${bx+6+i*5}" cy="${ground+rnd()*6-2}" r="2.2" fill="${['#F2B6C6','#FFE08A','#F07B6B','#FFFFFF'][Math.floor(rnd()*4)]}"/>`}
 else if(gard>.45)s+=`<ellipse cx="${bx+16}" cy="${ground+2}" rx="15" ry="8" fill="#5E8F4E"/>`;
 // tree
 const tx=sty.gar?24:W-34;s+=`<rect x="${tx-3}" y="${ground-36}" width="6" height="36" fill="#6B4E36"/>`+(gard<.35?`<path d="M${tx} ${ground-34} l-14 -16 M${tx} ${ground-40} l12 -18 M${tx} ${ground-30} l16 -6" stroke="#6B4E36" stroke-width="3"/>`:`<circle cx="${tx}" cy="${ground-48}" r="${16+gard*8}" fill="${mix('#8C8A55','#3E8A4C',gard)}"/>`);
 // extras for luxury
 if(q.garden===2)s+=`<rect x="${W-90}" y="${ground+8}" width="60" height="14" rx="7" fill="#5EC3E0" stroke="#fff" stroke-width="2"/><circle cx="${bx-6}" cy="${ground-12}" r="3" fill="#FFE59A"/><rect x="${bx-7}" y="${ground-10}" width="2" height="10" fill="#333"/>`;
 // junk for wrecks
 if(gard<.3){s+=`<rect x="${bx+bw+6}" y="${ground+6}" width="22" height="12" fill="#6E7378"/><circle cx="${bx+bw+12}" cy="${ground+20}" r="3" fill="#333"/><circle cx="${bx+bw+24}" cy="${ground+20}" r="3" fill="#333"/>`}
 if(gard<.5)s+=`<path d="M0 ${ground+2} L${W} ${ground+2}" stroke="#8B7B5B" stroke-dasharray="3 9" stroke-width="2"/>`;else s+=`<g stroke="${trim}" stroke-width="2">${Array.from({length:12},(_,i)=>`<line x1="${8+i*8}" x2="${8+i*8}" y1="${ground+6}" y2="${ground-6}"/>`).join('')}<line x1="4" x2="100" y1="${ground-2}" y2="${ground-2}"/></g>`;
 return s+'</svg>'}
