
/* ================= v2.0: RESULTS DAY, BOARDROOM, SHARE CARD ================= */
const V2_VER='2.3';
const V2_NEW=[['2.3','Cleaner Saffron Studio opening screen.'],['2.2','New Saffron Studio logo on the opening screen.'],['2.1','New name: Bank Boss: Banking Tycoon, a Saffron Studio game. New studio opening screen (tap to skip).'],['2.0','Results Day: analysts publish an estimate every quarter and your results BEAT or MISS it, with share-price reactions and headlines. Boardroom decisions with consequences that come back later. Share your results as a card.']];
const rr=(a,b)=>a+Math.random()*(b-a);
const inMain=()=>S&&!S.over&&!(S.me&&S.me.ret);

/* ---------- Results Day: the Street's estimate ---------- */
function setEst(){if(!inMain()||!PV||S.estQ===S.q)return;const p=PV.pat,noise=Math.max(.3,Math.abs(p)*rr(.05,.12));
 S.est=+(p+(Math.random()<.5?-1:1)*noise).toFixed(2);S.estQ=S.q;S.estN=Math.round(clamp(5+S.q/3+(S.listed?8:0),5,30))}
const vsOf=s=>s>.02?'beat':s<-.02?'miss':'inline';
function earnings(r,est,n){const sur=(r.pat-est)/Math.max(.5,Math.abs(est)),vs=vsOf(sur);r.est=est;r.estN=n;r.sur=sur;r.vs=vs;
 const react=clamp(sur*.55,-.12,.12)+rr(-.012,.012);r.react=react;if(S.listed){S.price=Math.max(1,S.price*(1+react));r.price=S.price}
 S.trust=clamp(S.trust+(vs==='beat'?2:vs==='miss'?-2:0),0,100);S.board=clamp(S.board+(vs==='beat'?3:vs==='miss'?-4:0),0,100);
 S.beatSt=vs==='beat'?(S.beatSt||0)+1:vs==='miss'?0:(S.beatSt||0);r.beatSt=S.beatSt;
 if(S.gm&&vs==='beat'){S.gm.xp+=30;if(S.gm.rep&&S.gm.rep.q===r.q)S.gm.rep.xp+=30}}
function headline(r){const b=S.name,p=cr(Math.abs(r.pat));const H={beat:[b+' smashes estimates with '+p+' profit',b+(S.listed?' beats the Street; shares in focus':' beats the Street with a strong quarter'),b+' surprises analysts as loan growth powers profit'],
 miss:[b+' disappoints; profit falls short of estimates',b+' misses the mark as costs bite',b+' results below Street hopes'],inline:[b+' delivers in line with estimates',b+' steady quarter matches analyst views']};
 return pick(H[r.vs])}
function earnCard(){const r=S.last;if(!r||!r.vs)return '';const up=r.sur>=0,stamp={beat:'BEAT',inline:'IN LINE',miss:'MISSED'}[r.vs];
 const react=S.listed?`<div class="ec-px ${r.react>=0?'pos':'neg'}">${r.react>=0?'▲':'▼'} Shares ${r.react>=0?'jump':'fall'} ${pc(Math.abs(r.react)*100,1)} to ₹${fmtPx(S.price)}</div>`:`<div class="ec-px ${r.vs==='beat'?'pos':r.vs==='miss'?'neg':''}">${r.vs==='beat'?'Analysts raise their view of your bank':r.vs==='miss'?'Analysts cut their view of your bank':'Analysts keep their view'}</div>`;
 return `<div class="card ec ec-${r.vs}"><div class="ec-paper">The Dalal Times · ${rlab(r.q)} results</div><div class="ec-head">${esc(headline(r))}</div>
 <div class="ec-row"><div><small>Net profit</small><b class="cup" data-to="${r.pat}">${cr(r.pat)}</b></div><div class="ec-stamp">${stamp}</div><div style="text-align:right"><small>Street estimate</small><b>${cr(r.est)}</b><small>${r.estN} analysts</small></div></div>
 <div class="ec-sur ${up?'pos':'neg'}">${up?'+':'−'}${pc(Math.abs(r.sur)*100,1)} vs estimate</div>${react}
 ${r.beatSt>=2?`<div class="ec-st">🔥 ${r.beatSt} beats in a row${r.vs==='beat'?' · +30 XP':''}</div>`:r.vs==='beat'?'<div class="ec-st">+30 XP for beating the Street</div>':''}
 <button class="btn alt" data-a="v2share" style="margin-top:8px">📤 Share these results</button></div>`}
function estCard(){if(!inMain()||S.est==null||S.estQ!==S.q||!PV)return '';const L=qLen(S.q),t=clamp((S.day||0)/L,0,1),soFar=PV.pat*t,pace=S.est*t,ahead=soFar>=pace;
 const pct=S.est>0?clamp(soFar/S.est*100,0,140):0;
 return `<div class="card ecl"><div class="ecl-h"><b>📊 Results Day: ${qlab(S.q)}</b><small>${S.estN} analysts expect net profit of <b>${cr(S.est)}</b></small></div>
 <div class="ecl-bar"><i style="width:${Math.min(100,pct/1.4)}%" class="${ahead?'g':'r'}"></i><em style="left:${100/1.4}%"></em></div>
 <div class="ecl-f"><span>Profit so far <b>${cr(soFar)}</b></span><span class="${ahead?'pos':'neg'}">${t<.05?'Quarter just started':ahead?'Ahead of the Street’s pace':'Behind the Street’s pace'}</span></div>
 <small class="sub">Your decisions during the quarter still change the result. Beat the estimate and the market rewards you.</small></div>`}

/* ---------- Boardroom: real dilemmas whose consequences come back later ---------- */
const bd=()=>S.bd||(S.bd={next:2,cur:null,used:[],later:[],log:[]});
const BDS={
 bigloan:()=>{const X=Math.max(20,Math.round(adv()*.06));return {t:'A ₹'+X.toLocaleString('en-IN')+' cr highway loan',d:`Vardhaman Infra wants ₹${X.toLocaleString('en-IN')} cr for a new expressway at 11.5% interest. Big income, but one borrower this large is a real risk.`,o:[
  ['Approve the full loan','Big interest income · 30% chance it turns bad in a year',()=>{S.loans.corp.std+=X;bd().later.push({q:S.q+4,k:'bigloan',x:X,p:.3});return 'Loan approved. The board is watching.'}],
  ['Approve half, with land as collateral','Safer · 12% chance of trouble',()=>{S.loans.corp.std+=X/2;bd().later.push({q:S.q+4,k:'bigloan',x:X/2,p:.12});return 'Half the loan approved, secured by land.'}],
  ['Decline politely','No risk · the board wanted growth',()=>{S.board=clamp(S.board-2,0,100);return 'You decline. Vardhaman goes to a rival bank.'}]]}},
 fintech:()=>{const F=+(Math.max(.5,adv()*.0008)).toFixed(1);return {t:'PayKaro wants to partner',d:'PayKaro, a payments app with 4 crore users, wants to offer your loans inside its app. Fast growth, but you depend on its handling of customer data.',o:[
  ['Partner fully','+6% customers, ₹'+F+' cr fees · 20% risk of an RBI data fine',()=>{S.cust*=1.06;S.oneoff+=F;bd().later.push({q:S.q+3,k:'fintech',p:.2,f:F*3});return 'PayKaro partnership live. Sign-ups are pouring in.'}],
  ['Partner with strict data rules','+3% customers · small compliance cost',()=>{S.cust*=1.03;S.oneoff-=F*.3;bd().later.push({q:S.q+3,k:'fintech',p:.04,f:F*3});return 'Partnership signed with tight data controls.'}],
  ['Say no','Nothing changes',()=>'You pass on PayKaro.']]}},
 whistle:()=>{const Z=+(Math.max(1,adv()*.0018)).toFixed(1);return {t:'A whistleblower in Indore',d:`A branch manager says gold loans worth ₹${Z} cr were given against fake gold. What do you do?`,o:[
  ['Investigate and tell RBI','Write off ₹'+(Z*.6).toFixed(1)+' cr now · trust and board rise',()=>{S.oneoff-=Z*.6;S.trust=clamp(S.trust+4,0,100);S.board=clamp(S.board+2,0,100);return 'You report it. RBI praises your honesty.'}],
  ['Fix it quietly','Smaller loss now · 50% chance it leaks later',()=>{S.oneoff-=Z*.3;bd().later.push({q:S.q+2,k:'whistle',p:.5,z:Z});return 'You handle it internally. For now.'}]]}},
 rival:()=>{const W=Math.max(30,Math.round(adv()*.05));return {t:'Rescue a failing bank?',d:`Konark Co-op Bank is collapsing. RBI asks if you will take over its ₹${W.toLocaleString('en-IN')} cr of loans at a discount. About 12% of them are already bad.`,o:[
  ['Take it over','Bigger loan book, ₹'+(W*.04).toFixed(1)+' cr bargain gain, new customers · more bad loans',()=>{S.loans.msme.std+=W*.88;S.loans.msme.npa+=W*.12;S.oneoff+=W*.04;S.cust*=1.04;S.trust=clamp(S.trust+3,0,100);return 'You rescue Konark’s depositors. RBI is grateful.'}],
  ['Decline','RBI finds another bank',()=>'RBI finds another buyer.']]}},
 farmers:()=>{const V=Math.max(20,Math.round(adv()*.03));return {t:'Loans for the sowing season',d:`The government asks banks to lend ₹${V.toLocaleString('en-IN')} cr to farmers before the monsoon, at low rates.`,o:[
  ['Lend the full amount','Helps your priority-sector target · lower interest · trust up',()=>{S.loans.agri.std+=V;S.oneoff-=V*.004;S.trust=clamp(S.trust+3,0,100);return 'Farmers get their loans. Your name spreads in villages.'}],
  ['Lend half','Some goodwill',()=>{S.loans.agri.std+=V/2;S.trust=clamp(S.trust+1,0,100);return 'You lend half the amount.'}],
  ['Decline','Trust falls a little',()=>{S.trust=clamp(S.trust-2,0,100);return 'You decline. Local papers notice.'}]]}},
 star:()=>{const C=+(Math.max(.8,S.equity*.004)).toFixed(1);return {t:'A cricket star as your face?',d:`The agent of a top cricketer offers a two-year brand-ambassador deal for ₹${C} cr.`,o:[
  ['Sign the deal','−₹'+C+' cr now · +4% customers · trust up',()=>{S.oneoff-=C;S.cust*=1.04;S.trust=clamp(S.trust+2,0,100);return 'Your ads are everywhere this IPL season.'}],
  ['Not now','Nothing changes',()=>'You keep the money.']]}},
 cyber:()=>{const C=+(Math.max(.8,adv()*.0007)).toFixed(1);return {t:'A ransomware warning',d:`Your security team warns that a ransomware gang is targeting Indian banks. A full upgrade now costs ₹${C} cr.`,o:[
  ['Upgrade now','−₹'+C+' cr · safe from this gang',()=>{S.oneoff-=C;return 'Systems hardened. The team sleeps better.'}],
  ['Wait and watch','No cost now · 35% chance of an attack',()=>{bd().later.push({q:S.q+2,k:'cyber',p:.35,c:C});return 'You decide to wait.'}]]}}};
function bdOffer(){const B=bd();if(!inMain()||B.cur||S.q<B.next||S.q<2)return;const keys=Object.keys(BDS).filter(k=>!B.used.includes(k));const k=keys.length?pick(keys):pick(Object.keys(BDS));if(!keys.length)B.used=[];
 B.cur={k,q:S.q};B.used.push(k);B.next=S.q+3+Math.floor(Math.random()*2)}
function bdChoose(i){const B=bd(),c=B.cur;if(!c)return;const a=BDS[c.k]();const o=a.o[i]||a.o[a.o.length-1];const msg=o[2]();B.log.push({q:S.q,k:c.k,t:a.t,c:o[0]});B.cur=null;bal();preview();toast('🏛️ '+msg)}
function bdLater(){const B=bd(),now=S.q,out=[];B.later=B.later.filter(L=>{if(L.q>now)return true;const bad=Math.random()<L.p;
 if(L.k==='bigloan'){if(bad){const m=Math.min(L.x*.6,S.loans.corp.std);S.loans.corp.std-=m;S.loans.corp.npa+=m;S.board=clamp(S.board-6,0,100);out.push('Vardhaman Infra stops paying. '+cr(m)+' of its loan turns bad.')}else{S.oneoff+=L.x*.01;out.push('Vardhaman Infra’s expressway opens on time. The loan is safe and pays a bonus fee.')}}
 if(L.k==='fintech'&&bad){S.equity=Math.max(1,S.equity-L.f);S.trust=clamp(S.trust-5,0,100);out.push('RBI fines you '+cr(L.f)+' after a PayKaro data leak.')}
 if(L.k==='whistle'&&bad){S.equity=Math.max(1,S.equity-L.z*.8);S.trust=clamp(S.trust-10,0,100);S.board=clamp(S.board-8,0,100);out.push('The fake-gold scandal leaks to the press. RBI imposes a '+cr(L.z*.8)+' penalty.')}
 if(L.k==='cyber'&&bad){S.oneoff-=L.c*3;S.trust=clamp(S.trust-6,0,100);S.cust*=.98;out.push('Ransomware hits your systems for two days. Recovery costs '+cr(L.c*3)+' next quarter.')}
 return false});if(out.length){S.news=(S.news||[]).concat(out);bal()}}
function boardCard(){const B=S&&S.bd;if(!inMain()||!B||!B.cur)return '';const a=BDS[B.cur.k]();
 return `<div class="card bdc"><div class="bdc-h">🏛️ Board agenda <small>decide before the quarter ends</small></div><div class="bdc-t">${esc(a.t)}</div><p>${esc(a.d)}</p>
 <div class="bdc-o">${a.o.map((o,i)=>`<button class="bdo" data-a="bdo" data-v="${i}"><b>${esc(o[0])}</b><small>${esc(o[1])}</small></button>`).join('')}</div><small class="sub">If you don’t decide, the board picks “${esc(a.o[a.o.length-1][0])}”.</small></div>`}

/* ---------- share card ---------- */
async function v2Card(){const r=S.last;const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),ser="Georgia,'Times New Roman',serif",sans="system-ui,Roboto,sans-serif";
 let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#103A34');g.addColorStop(1,'#071C19');x.fillStyle=g;x.fillRect(0,0,W,H);
 x.strokeStyle='rgba(217,178,95,.12)';x.lineWidth=2;for(let i=0;i<14;i++){x.beginPath();x.arc(W*.82,H*.16,60+i*36,0,7);x.stroke()}
 x.strokeStyle='#D9B25F';x.lineWidth=6;x.strokeRect(40,40,W-80,H-80);
 x.textAlign='center';x.fillStyle='#F3DE9C';x.font=`600 34px ${sans}`;x.fillText('THE DALAL TIMES · '+rlab(r.q).toUpperCase()+' RESULTS',W/2,140);
 x.fillStyle='#FFFFFF';x.font=`700 74px ${ser}`;x.fillText(S.name,W/2,250);
 x.fillStyle='#D9B25F';x.font=`600 38px ${sans}`;x.fillText('Net profit',W/2,400);x.fillStyle='#FFFFFF';x.font=`700 120px ${ser}`;x.fillText(cr(r.pat),W/2,530);
 if(r.vs){x.save();x.translate(W/2,720);x.rotate(-.08);x.strokeStyle=r.vs==='miss'?'#E5484D':'#3DD68C';x.fillStyle=x.strokeStyle;x.lineWidth=10;x.strokeRect(-260,-80,520,160);x.font=`900 104px ${sans}`;x.fillText({beat:'BEAT',inline:'IN LINE',miss:'MISSED'}[r.vs],0,38);x.restore();
  x.fillStyle='#E9EFEC';x.font=`500 40px ${sans}`;x.fillText('Street estimate '+cr(r.est)+' · '+(r.sur>=0?'+':'−')+pc(Math.abs(r.sur)*100,1),W/2,880)}
 const gr=S.gm&&S.gm.rep&&S.gm.rep.q===r.q?S.gm.rep.grade:null;x.fillStyle='#F3DE9C';x.font=`600 40px ${sans}`;x.fillText([gr?'Quarter grade '+gr:null,S.beatSt>=2?S.beatSt+' beats in a row':null].filter(Boolean).join(' · '),W/2,980);
 x.fillStyle='#D9B25F';x.font=`italic 700 60px ${ser}`;x.fillText('Bank Chairman India',W/2,1180);x.fillStyle='rgba(255,255,255,.6)';x.font=`500 28px ${sans}`;x.fillText('A banking game · all banks are fictional',W/2,1230);
 return c.toDataURL('image/png')}
async function v2Share(){let url;try{url=await v2Card()}catch(e){return toast('Could not make the card.')}const r=S.last,txt=S.name+' '+(r.vs==='beat'?'beat':r.vs==='miss'?'missed':'met')+' the Street with '+cr(r.pat)+' profit in '+rlab(r.q)+'! 🏦 #BankChairmanIndia';
 try{const blob=await (await fetch(url)).blob(),file=new File([blob],'bank-results.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],text:txt});return}}catch(e){}
 UI.v2img=url;UI.sheet={k:'v2img',back:UI.sheet};render()}

/* ---------- version and fiction note ---------- */
function verCard(){return `<div class="card vcard"><div class="row" style="display:flex;align-items:center;gap:8px"><b style="flex:1">What’s new</b><span class="vtag">Version ${V2_VER}</span></div>${V2_NEW.map(c=>`<p class="sub" style="margin:6px 0 0"><b>v${c[0]}</b> · ${esc(c[1])}</p>`).join('')}<p class="sub" style="margin-top:8px">Bank Boss: Banking Tycoon is a game by Saffron Studio. All banks, companies and people in it are fictional; any resemblance is coincidental.</p></div>`}

/* ---------- hooks into the core engine ---------- */
(function(){
 const _pv=preview;preview=function(){const r=_pv.apply(this,arguments);try{setEst();bdOffer()}catch(e){console.error(e)}return r};
 const _eq=endQuarter;endQuarter=function(){const est=S.est,eq=S.estQ,n=S.estN,B=S.bd,pend=B&&B.cur;
  if(pend&&inMain()){try{bdChoose(99)}catch(e){}}
  const r0=S.q;const out=_eq.apply(this,arguments);
  try{if(S.q===r0+1&&S.last&&!S.last.vs&&est!=null&&eq===r0)earnings(S.last,est,n);if(S.q===r0+1)bdLater()}catch(e){console.error(e)}return out};
 const _vd=vDesk;vDesk=function(){const h=_vd.apply(this,arguments);const add=boardCard()+estCard();return (h.includes('class="card gmc')?h.replace('<div class="card gmc',add+'<div class="card gmc'):add+h)+verCard()};
 const _sh=sheetHTML;sheetHTML=function(){const s=UI.sheet;if(s&&s.k==='v2img')return `<div class="scrim" data-a="scrim"><div class="sheet" role="dialog" aria-modal="true"><h2>Your results card</h2><img src="${UI.v2img}" alt="Results card" style="width:100%;border-radius:12px"><p class="sub">Press and hold the image to save or share it.</p><button class="btn" data-a="v2back">Back</button></div></div>`;return _sh.apply(this,arguments)};
 const _lu=liveUpdate;liveUpdate=function(){const r=_lu.apply(this,arguments);try{const el=document.querySelector('.ecl');if(el){const h=estCard();if(h)el.outerHTML=h}}catch(e){}return r};
 const _rd=render;render=function(){const r=_rd.apply(this,arguments);try{v2Count()}catch(e){}return r};
 document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el)return;const a=el.dataset.a;
  if(a==='bdo'){bdChoose(+el.dataset.v);render()}else if(a==='v2share'){v2Share()}else if(a==='v2back'){UI.sheet=(UI.sheet&&UI.sheet.back)||null;render()}});
})();
function v2Count(){document.querySelectorAll('.cup:not([data-done])').forEach(el=>{el.dataset.done=1;const to=+el.dataset.to,t0=performance.now(),D=900;const f=n=>{const k=Math.min(1,(n-t0)/D),e=1-Math.pow(1-k,3);el.textContent=cr(to*e);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}
// the core already ran its first preview before this module loaded
try{setEst();bdOffer();render()}catch(e){console.error(e)}
