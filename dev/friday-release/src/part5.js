
/* ================= V2: PORTRAITS ================= */
const ROLES=['hero','heroine','dir','music','writer','cine'];
const ROLE_N={hero:'Hero',heroine:'Heroine',dir:'Director',music:'Music director',writer:'Writer',cine:'Cinematographer'};
function hsh(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function prng(seed){let x=seed||1;return ()=>{x^=x<<13;x>>>=0;x^=x>>>17;x^=x<<5;x>>>=0;return x/4294967296}}
function isFem(t){if(t.g)return t.g==='f';const fn=t.n.split(' ')[0];return t.role==='heroine'||NM.f.includes(fn)||NM.hf.includes(fn)}
const PC={};
function face(t,sz){const k=t.id+(sz||34)+(S.yr-t.born>52?'o':'');if(PC[k])return PC[k];const r=prng(hsh(t.id+t.n)),P=a=>a[Math.floor(r()*a.length)],f=isFem(t),hw=t.ind==='hw',old=S.yr-t.born>52;
 const skin=hw?P(['#F3D2B8','#E9BC98','#C68E68','#8A5A3B','#F1C7A5']):P(['#F1C7A5','#E0AC82','#D29A70','#C98E66','#A86F4C','#8A5A3B']);
 const hair=old?P(['#9C9C9C','#BDBDBD','#7D7D7D']):hw?P(['#1B1410','#3B2416','#8B5A2B','#C9A15B','#5A3A22']):P(['#120C09','#1B1410','#2B1B12','#3B2416']);
 const cloth=P(['#E8336F','#1BB3A0','#F6A623','#7C3AED','#2563EB','#F2F2F2','#111827','#B91C1C']);
 let s=`<svg viewBox="0 0 64 64" width="${sz||34}" height="${sz||34}" aria-hidden="true">`;
 if(f){const st=P([0,0,1,2]);if(st===0)s+=`<path d="M17 30 Q15 12 32 11 Q49 12 47 30 L49 56 L15 56 Z" fill="${hair}"/>`;if(st===2)s+=`<path d="M18 30 Q17 13 32 12 Q47 13 46 30 L47 44 L17 44 Z" fill="${hair}"/>`}
 s+=`<path d="M12 64 Q14 49 32 48 Q50 49 52 64 Z" fill="${cloth}"/><rect x="27" y="42" width="10" height="9" rx="3" fill="${skin}"/>`;
 s+=`<ellipse cx="32" cy="32" rx="${f?12.5:13.5}" ry="${f?15:15.5}" fill="${skin}"/>`;
 if(f){const st2=r();s+=`<path d="M19 30 Q19 14 32 14 Q45 14 45 30 Q42 20 32 19 Q23 19 19 30Z" fill="${hair}"/>`;if(st2<.3)s+=`<circle cx="32" cy="11" r="6" fill="${hair}"/>`}
 else{const hs=P([0,1,2,3]);if(old&&r()<.3)s+=`<path d="M19 28 Q20 22 24 21 M45 28 Q44 22 40 21" stroke="${hair}" stroke-width="4" fill="none"/>`;
  else if(hs===0)s+=`<path d="M18 30 Q17 14 32 13 Q47 14 46 30 Q44 20 32 20 Q21 20 18 30Z" fill="${hair}"/>`;
  else if(hs===1)s+=`<path d="M18 29 L20 15 L25 19 L28 12 L32 18 L36 11 L39 18 L44 14 L46 29 Q43 21 32 21 Q22 21 18 29Z" fill="${hair}"/>`;
  else if(hs===2)s+=`<path d="M18 31 Q16 13 34 13 Q48 15 46 30 Q40 18 26 21 Q20 24 18 31Z" fill="${hair}"/>`;
  else s+=`<path d="M17 36 Q14 12 32 12 Q50 12 47 36 L45 26 Q40 19 32 19 Q24 19 19 26Z" fill="${hair}"/>`}
 s+=`<path d="M24.5 28.5 Q27 27 29.5 28.5 M34.5 28.5 Q37 27 39.5 28.5" stroke="#2A1A12" stroke-width="1.5" fill="none" stroke-linecap="round"/><ellipse cx="27" cy="32" rx="1.7" ry="2" fill="#1B1410"/><ellipse cx="37" cy="32" rx="1.7" ry="2" fill="#1B1410"/>`;
 s+=`<path d="M32 33 Q30.5 37.5 32.5 38" stroke="rgba(0,0,0,.25)" stroke-width="1.2" fill="none"/>`;
 s+=f?`<path d="M28 42 Q32 44.5 36 42" stroke="#B83250" stroke-width="2" fill="none" stroke-linecap="round"/>`:`<path d="M28 42 Q32 44 36 42" stroke="#7A3B2E" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
 if(!f&&r()<.35)s+=`<path d="M27.5 40 Q32 38.3 36.5 40" stroke="${hair}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
 if(!f&&r()<.25)s+=`<path d="M20 36 Q21 47 32 48 Q43 47 44 36 Q41 45 32 45 Q23 45 20 36Z" fill="${hair}" opacity=".85"/>`;
 if(f&&!hw&&r()<.45)s+=`<circle cx="32" cy="25" r="1.3" fill="#C8102E"/>`;
 if(f&&r()<.5)s+=`<circle cx="19.5" cy="36" r="1.6" fill="#F2C94C"/><circle cx="44.5" cy="36" r="1.6" fill="#F2C94C"/>`;
 if(t.role==='writer'||(old&&r()<.4))s+=`<g stroke="#2A1A12" stroke-width="1.3" fill="rgba(255,255,255,.15)"><circle cx="27" cy="32" r="3.8"/><circle cx="37" cy="32" r="3.8"/><path d="M30.8 32 H33.2"/></g>`;
 if(t.role==='music')s+=`<path d="M17 31 Q17 12 32 12 Q47 12 47 31" stroke="#222" stroke-width="2.6" fill="none"/><rect x="14" y="28" width="6" height="9" rx="2" fill="#222"/><rect x="44" y="28" width="6" height="9" rx="2" fill="#222"/>`;
 if(t.role==='dir'&&r()<.5)s+=`<path d="M22 31 h8 v3.5 h-8z M34 31 h8 v3.5 h-8z M30 32 h4" fill="#111" stroke="#111" stroke-width=".8"/>`;
 if(t.role==='cine')s+=`<path d="M17 22 Q32 10 47 22 L47 24 L17 24Z" fill="${P(['#1F2937','#7C2D12','#14532D'])}"/><rect x="40" y="22" width="12" height="3" rx="1.5" fill="#111"/>`;
 return PC[k]=s+'</svg>'}

/* ================= V2: STUDIO LEVELS ================= */
const LVL=['Small Mumbai office','Independent production house','Established Bollywood studio','Major Indian production company','Pan-India film empire','International production house','Hollywood powerhouse'];
const LVL_NEED=['','Release 3 films with at least one Hit','Move to the Andheri office','Move to the Film City studio','Open 5 film industries or build a Dubbing studio','Move to the Mega studio','Make a Hollywood Hit'];
function studioLvl(){const c=[()=>1,()=>S.films.length>=3&&S.films.some(f=>f.final&&f.v>=3),()=>S.office>=1,()=>S.office>=2,()=>S.un.ind.length>=5||S.un.dept.includes('dub'),()=>S.office>=3,()=>S.films.some(f=>f.ind==='hw'&&f.final&&f.v>=3)];let l=0;while(l<7&&c[l]())l++;return Math.max(1,l)}
const lvlBoost=()=>1+((S.lvl||1)-1)*.03;
function studioSVG(l){const W=360,H=170;let s=`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${LVL[l-1]}" style="display:block;border-radius:14px"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140B2E"/><stop offset="1" stop-color="#3A1E5C"/></linearGradient><radialGradient id="glow" cx=".5" cy="1" r=".7"><stop offset="0" stop-color="#F6A623" stop-opacity=".45"/><stop offset="1" stop-color="#F6A623" stop-opacity="0"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#sky)"/>`;
 const r=prng(7);for(let i=0;i<26;i++)s+=`<circle cx="${r()*W}" cy="${r()*70}" r="${r()*1.2+.3}" fill="#FFF4E0" opacity="${.3+r()*.6}"/>`;
 s+=`<circle cx="318" cy="30" r="13" fill="#FFF1C9"/><circle cx="324" cy="26" r="12" fill="#140B2E" opacity=".9"/>`;
 if(l>=4)[[90,1],[270,-1]].forEach(([x,d])=>{s+=`<path d="M${x} ${H-30} L${x+d*70-18} 0 L${x+d*70+18} 0 Z" fill="#FFE7A0" opacity=".12"/>`});
 // skyline
 let sk='';const r2=prng(3);for(let x=0;x<W;){const w=14+r2()*22,h=20+r2()*45;sk+=`<rect x="${x}" y="${H-30-h}" width="${w}" height="${h}" fill="#241444"/>`;x+=w+2}s+=sk;
 s+=`<rect y="${H-30}" width="${W}" height="30" fill="#120A24"/><rect y="${H-30}" width="${W}" height="30" fill="url(#glow)"/>`;
 const B=[[70,40],[100,55],[150,75],[190,92],[230,108],[120,128],[250,128]][l-1],bx=(W-B[0])/2,by=H-30-B[1];
 const wall=['#5B3A2E','#6B4A8A','#7A2E4A','#3F2A78','#2E3F7A','#1E3A5F','#3F2A78'][l-1];
 s+=`<rect x="${bx}" y="${by}" width="${B[0]}" height="${B[1]}" fill="${wall}"/>`;
 const rows=Math.floor((B[1]-18)/14),cols=Math.floor(B[0]/16),r3=prng(l*11);
 for(let i=0;i<rows;i++)for(let j=0;j<cols;j++)s+=`<rect x="${bx+6+j*16}" y="${by+20+i*14}" width="9" height="8" rx="1" fill="${r3()<.75?'#FFD27A':'#2A1C4A'}" opacity="${r3()*.4+.6}"/>`;
 if(l===6||l===7){s+=`<rect x="${bx-60}" y="${by+50}" width="60" height="${B[1]-50}" fill="#2A1C4A"/><rect x="${bx+B[0]}" y="${by+40}" width="60" height="${B[1]-40}" fill="#2A1C4A"/>`;for(let i=0;i<4;i++){s+=`<rect x="${bx-52+i*14}" y="${by+60}" width="8" height="${B[1]-70}" fill="#FFD27A" opacity=".35"/><rect x="${bx+B[0]+6+i*14}" y="${by+50}" width="8" height="${B[1]-60}" fill="#FFD27A" opacity=".35"/>`}}
 if(l>=3){const mw=Math.min(B[0]-10,150);s+=`<rect x="${(W-mw)/2}" y="${by-16}" width="${mw}" height="18" rx="3" fill="#1C1233" stroke="#F6A623" stroke-width="1.5"/>`;for(let i=0;i<Math.floor(mw/8);i++)s+=`<circle cx="${(W-mw)/2+5+i*8}" cy="${by-16}" r="1.6" fill="#FFE7A0"/>`}
 const nm=esc(S.name).slice(0,22);s+=`<text x="${W/2}" y="${l>=3?by-4:by+13}" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="${l>=3?11:9}" fill="#F6A623">${nm}</text>`;
 if(l>=5)s+=`<rect x="20" y="${H-80}" width="54" height="34" fill="#E8336F"/><rect x="24" y="${H-76}" width="46" height="26" fill="#2B1050"/><text x="47" y="${H-59}" text-anchor="middle" font-size="9" fill="#F2C94C" font-family="Georgia,serif" font-weight="700">NOW</text><text x="47" y="${H-50}" text-anchor="middle" font-size="7" fill="#FFF4E0">SHOWING</text><rect x="45" y="${H-46}" width="3" height="16" fill="#333"/>`;
 if(l>=2)s+=`<rect x="${bx+B[0]/2-9}" y="${H-46}" width="18" height="16" fill="#120A24"/><rect x="${bx+B[0]/2-9}" y="${H-46}" width="18" height="16" fill="none" stroke="#F6A623" stroke-width="1"/>`;
 if(l>=7){s+=`<g fill="#F2C94C"><path d="M300 ${H-58} l3 8 h8 l-6.5 5 l2.5 8 l-7-5 l-7 5 l2.5-8 l-6.5-5 h8z"/></g>`}
 return s+'</svg>'}
function lvlCard(){const l=S.lvl||1;return `<div class="card" style="padding:10px">${officeArt(S.office)}<div class="row" style="margin-top:10px"><div style="flex:1"><b style="font:700 16px var(--dsp)">Level ${l}: ${LVL[l-1]}</b><br><small class="sub" style="margin:0">${l<7?'Next: '+LVL_NEED[l]:'You have reached the top.'}</small></div><span class="tag y">+${Math.round((lvlBoost()-1)*100)}% openings</span></div><div class="bar" style="height:5px"><i style="width:${l/7*100}%;background:linear-gradient(90deg,var(--mg),var(--gd))"></i></div></div>`}
function shLvl(s){sfx('chime');return `<div class="mq"><div class="mqi"><small style="color:var(--mu)">Studio level ${s.l}</small><div class="vd v5">${LVL[s.l-1]}</div></div></div>${officeArt(S.office)}<p>Every film you release now opens ${Math.round((s.l-1)*3)}% bigger.${s.l<7?' Next level: '+LVL_NEED[s.l]+'.':''}</p><button class="btn" data-a="close">Celebrate</button>`}

/* ================= V2: PRE-RELEASE CAMPAIGN ================= */
const PROMO={
 fl:{t:'First look',q:'Which poster should you reveal first?',o:[['Hero in an action pose',['act','pat','spo','myth','thr','sup','mil','his','fan','crm']],['The lead pair together',['rom','fam','com','dan','kid','ani']],['A mysterious silhouette',['thr','hor','sci','soc','bio','mys','pol']]]},
 te:{t:'Teaser',q:'How do you launch the teaser?',o:[['Release it free',null],['Play it before a big film in cinemas',null,.04]]},
 tr:{t:'Trailer launch',q:'What kind of trailer do you cut?',o:[['Mass trailer: action, punchlines, whistles',['act','pat','spo','myth','com','sup','mil','his','fan','dan','crm']],['Class trailer: story, emotion, music',['rom','fam','soc','bio','thr','hor','sci','mys','pol','kid','ani']]]}};
function promoRes(p,st,i){const o=PROMO[st].o[i],star=(gTal(p.cast.hero).sp+gTal(p.cast.heroine).sp)/20,net=S.yr>=2010;let f=1,txt;
 if(o[2]){const c=TIER[p.tier].c*era()*o[2];S.cash-=c;led('mkt',-c);f*=1.1}
 if(st==='te'){const est=clamp(quality(p)+rnd(-1,1),0,10),views=Math.round((star*60+est*12)*(1+S.fame/60)*(net?1:.4))/10;f*=est>=7.5?1.12:est>=5?1.03:.92;
  txt=(net?views+' lakh views in 24 hours. ':'The TV promo plays everywhere. ')+(est>=7.5?'Audiences love it. People are already calling it a must-watch.':est>=5?'A decent response. Some like it, some are waiting for the trailer.':'Viewers are mocking it online. Trolls have found your film.')}
 else{const fit=o[1].includes(p.gen);f*=fit?1.1:.96;const likes=Math.round((star*80+30)*(fit?1.4:.8)*(1+S.fame/50));
  txt=st==='fl'?(fit?likes+' thousand likes. The look is perfect for a '+gG(p.gen).n.toLowerCase()+' film.':'Only '+likes+' thousand likes. Fans say the poster does not match the film.'):(fit?'The trailer hits the spot. '+(net?'Trending at number 1 for three days.':'Cinema halls cheer when it plays.'):'A good trailer, but it sells the wrong film. Buzz is muted.')}
 p.mods.h*=f;return {txt,f}}
function shPromo(s){const p=S.prods.find(x=>x.id===s.id);if(!p)return '<button class="btn" data-a="close">OK</button>';const P=PROMO[s.st];
 if(s.res)return `<small class="sub">${esc(p.title)}</small><h2>${P.t}</h2><div style="width:120px;align-self:center">${poster(p)}</div><div class="note ${s.res.f>=1.05?'g':s.res.f<1?'r':''}">${esc(s.res.txt)}</div><div class="kv"><span>Hype</span><b class="${s.res.f>=1?'pos':'neg'}">${s.res.f>=1?'▲':'▼'} ${Math.abs(Math.round((s.res.f-1)*100))}%</b></div><button class="btn" data-a="close">Continue</button>`;
 return `<small class="sub">Promoting ${esc(p.title)}</small><h2>${P.t}</h2><div style="width:120px;align-self:center">${poster(p)}</div><p>${P.q}</p><div class="ppl">${P.o.map((o,i)=>`<button class="btn ${i?'alt':''}" data-a="promo" data-v="${i}">${o[0]}${o[2]?' ('+cr(TIER[p.tier].c*era()*o[2])+')':''}</button>`).join('')}</div>`}
function autoPromo(p,st){const o=PROMO[st].o;let i=0;if(st!=='te')i=Math.max(0,o.findIndex(x=>x[1].includes(p.gen)));promoRes(p,st,i)}

/* ================= V2: COUNT-UP ANIMATION ================= */
function countUp(el,to,ms){if(!el)return;const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;if(rm){el.textContent=cr(to);return}const t0=performance.now();const f=now=>{const k=Math.min(1,(now-t0)/ms),e=1-Math.pow(1-k,3);el.textContent=cr(to*e);if(k<1&&document.body.contains(el))requestAnimationFrame(f)};requestAnimationFrame(f)}
function runReveal(){clearTimeout(UI.rv);const st=[...document.querySelectorAll('.stg')];if(!st.length)return;let i=0;const step=()=>{const e=st[i];if(!e)return;e.classList.add('on');const n=e.querySelector('[data-to]');if(n)countUp(n,+n.dataset.to,700);i++;if(i<st.length)UI.rv=setTimeout(step,950)};step()}
function skipReveal(){clearTimeout(UI.rv);document.querySelectorAll('.stg').forEach(e=>{e.classList.add('on');const n=e.querySelector('[data-to]');if(n)n.textContent=cr(+n.dataset.to)})}
