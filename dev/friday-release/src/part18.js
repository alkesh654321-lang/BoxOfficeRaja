
/* ================= CINEMA OCCUPANCY v2 + PARTNER DEALS ================= */
// --- season and market heat: every cinema shows the whole industry's films, so halls breathe with the calendar ---
function seasonF(){const w=S.wk;let f=1;FEST.forEach(([fw,n])=>{const d=Math.abs(w-fw);if(d===0)f=Math.max(f,n==='Diwali'?1.55:1.4);else if(d===1)f=Math.max(f,1.15)});if(w>=9&&w<=16)f*=.8;if(w>=26&&w<=32)f*=.88;return f}
function mktHeat(){if(S.mhW!==aw()){S.mhW=aw();S.mh=clamp((S.mh||1)*.8+.2*rnd(.6,1.45),.65,1.45)}return S.mh||1}
const natW=()=>natBO()/52;
function tPrice(b,c){return 25*era()*Math.pow(c.cost,.7)*POL[b.pol].p}
// own films running nationally pull extra people into your halls, in proportion to how big they are this week
function filmPull(c){let s=0;S.runs.forEach(r=>{const f=S.films.find(x=>x.id===r.id);if(!f||!r.i||f.excl==='cin'||f.excl==='app'||f.excl==='tv'||f.dto)return;const g=f.weeks[r.i-1]||0;
  let lm=c.lang.includes(f.ind)?1:(!c.w&&f.ind==='bw')?.6:f.ind==='hw'?.5:.15;const mass=f.tone==='mass'||['act','myth','sup','dan'].includes(f.gen),cls=f.tone==='class'||f.ind==='hw'||['thr','mys','pol','bio'].includes(f.gen);
  if(c.t>=3&&mass)lm*=1.4;if(c.t>=3&&f.ind==='hw')lm*=.5;if(c.t===1&&cls)lm*=1.3;s+=lm*Math.min(1,g/natW())*.6});return Math.min(.6,s)}
// exclusive films (yours and partners') sell seats only in your chain: spread their tickets over your halls
function exWeekG(){const C=cine();if(C.exW===aw())return C.exG||0;let g=0;S.runs.forEach(r=>{const f=S.films.find(x=>x.id===r.id);if(f&&r.i&&f.excl==='cin')g+=f.weeks[r.i-1]||0});
 (S.deals||[]).forEach(d=>(d.films||[]).forEach(p=>{if(p.k==='cin'&&p.i!=null&&p.i<p.weeks.length)g+=p.weeks[p.i]*seatShare()}));C.exW=aw();C.exG=g;return g}
const fullCapW=()=>cine().br.reduce((a,b)=>a+b.sc*seatsFor(b)*tPrice(b,gCity(b.c))/1e7,0);
function brWeek(b){const c=gCity(b.c),pa=b.pol===2?1+(c.cost-1)*.25:b.pol===0?1+(1-c.cost)*.3:1,age=Math.max(.65,1-(S.yr-b.ren)*.035),n=cine().br.filter(x=>x.c===b.c).length,cann=1/(1+.3*(n-1));
 const base=.205*Math.pow(c.dem/c.comp,1)*POL[b.pol].o*pa*age*cann*seasonF()*mktHeat()*rnd(.92,1.08),pull=filmPull(c),cap=fullCapW()||1,ex=Math.min(.6,exWeekG()/cap),
  occ=clamp(base*(1+pull*.4)+pull*.55,.03,.95-ex),rev=b.sc*seatsFor(b)*occ*tPrice(b,c)/1e7,fnb=rev*.45*(cine().fnb?1.3:1),cost=b.sc*.0048*era()*c.cost+.0018*era()*Math.max(.6,Math.min(1,b.sc/4));
 b.occ=Math.min(.97,occ+ex);b.oEx=ex;b.lp=rev+fnb-cost;b.lc=cost;b.av=b.av==null?b.lp:b.av*.94+b.lp*.06;b.yp=(b.yp||0)+b.lp;return b.lp}

/* ---------------- PARTNER DEALS: other studios' films on your platforms ---------------- */
const INDIE=['Kahaani Kaarkhana','Chai Pe Cinema Films','Chambal Pictures','Lal Batti Studios','Mitti Motion Pictures','Gully Boyz Films','Neel Kamal Productions','Saanjh Films','Patang Pictures','Bindu Arts'];
const DK={cin:{n:'Raja Cinemas exclusive',ic:'🎟️',own:()=>cine().br.length>=4,why:'Needs 4 Raja Cinemas branches.'},tv:{n:'Raja TV world premiere',ic:'📺',own:()=>empL('tv'),why:'Needs Raja TV.'},app:{n:'Raja Play exclusive',ic:'📱',own:()=>empL('ott'),why:'Needs Raja Play.'}};
const deals=()=>S.deals||(S.deals=[]),doffs=()=>S.dOff||(S.dOff=[]);
// a partner film: quality depends on the partner's reputation
function pFilm(d){const rep=d.rep,Q=clamp((d.indie?rnd(2.5,8.5):rnd(3.8,8.6))+(rep-3)*.5+(d.indie&&R()<.12?1.5:0),1.5,9.8),tier=d.indie?1:clamp(Math.round(rep/2),1,3);
 const T=['Dil Ka Rishta','Khatarnak','Babuji','Raat Baaki','Sapno Ka Sheher','Toofan','Mohalla','Shor','Rangbaaz','Pehla Pyaar','Dhadkan Express','Ghunghroo','Sarhad','Jugaad','Chakravyuh','Aasmaan','Naya Daur','Kismat Connection','Zeher','Lakeer'];
 return {t:pick(T)+(R()<.3?' '+pick(['2','Returns','Reloaded']):''),Q:+Q.toFixed(1),tier,k:d.k,w0:aw()}}
// expected value of one partner film for you, used to price fair offers
function pVal(k,Q,tier){if(k==='cin'){const open=natW()*Math.pow(Q/10,2)*.9*(.5+tier*.5),ef=exclFrac(),dec=clamp(.27+Q*.058,.2,.87);let tot=0,cap=fullCapW()*.55,dd=open*ef;for(let i=0;i<20&&dd>cap*.03;i++){tot+=Math.min(dd,cap);dd*=dec}return {gross:tot,mine:tot*.8,theirs:tot*.5}}
 if(k==='tv'){const J=(Q/10)*(Q/10)*3.2*(1+tier*.2)*Math.max(.15,1-tvc().trp/16),l=empL('tv')||1;return {J,val:J*l*.05*era()*21}}
 const l=empL('ott')||1,add=(Q/10)*(Q/10)*(1+tier*.2)*6*(1+l*.1),a=appx(),wkV=APRICE[a.pi]*.0023*.6*AEL[a.pi];return {add,val:add/.12*wkV*70}}
function mkOffer(){const ks=Object.keys(DK).filter(k=>DK[k].own());if(!ks.length)return null;const k=pick(ks),indie=R()<.35,rv=!indie&&S.rivals&&S.rivals.length?pick(S.rivals):null;
 const d={id:'d'+aw()+Math.floor(R()*1e4),k,indie,pn:indie?pick(INDIE):(rv?rv.n:pick(INDIE)),rep:indie?Math.ceil(rnd(1,4)):Math.ceil(rnd(2.5,5)),per:indie?1:pick([1,2,2,3]),yrs:indie?0:pick([2,3,3,4]),exp:aw()+10};
 const Qexp=(d.indie?5.5:6.2)+(d.rep-3)*.5,tierE=d.indie?1:clamp(Math.round(d.rep/2),1,3),v=pVal(k,Qexp,tierE);
 if(k==='cin'){d.fee=+(v.theirs*rnd(1,1.5)).toFixed(2);d.fee=Math.max(.05*era(),d.fee)}else d.fee=+Math.max(.03*era(),v.val*rnd(.75,1.15)).toFixed(2);
 d.films=[];d.paid=0;d.earn=0;d.left=d.indie?1:d.per*d.yrs;return d}
function dealTick(){// offers arrive now and then
 if(!S.dNext)S.dNext=aw()+8;if(aw()>=S.dNext){S.dNext=aw()+Math.round(rnd(9,16));const o=mkOffer();if(o&&doffs().length<3){doffs().push(o);news('🤝 '+o.pn+' offers a deal: '+(o.indie?'its new film':o.per+' film'+(o.per>1?'s':'')+' a year for '+o.yrs+' years')+' as a '+DK[o.k].n+'.');toast('🤝 New partner offer on the Empire tab')}}
 S.dOff=doffs().filter(o=>o.exp>aw());
 deals().forEach(d=>{if(d.done)return;
  // schedule next film
  if(d.left>0&&aw()>=(d.nx||0)){if(!DK[d.k].own()){d.done=1;news('The '+d.pn+' deal ends: you no longer own the platform.');return}
   const p=pFilm(d);d.left--;d.nx=aw()+(d.indie?999:Math.round(52/d.per*rnd(.85,1.15)));
   if(d.k==='cin'){const tier=p.tier,open=natW()*Math.pow(p.Q/10,2)*.9*(.5+tier*.5)*rnd(.8,1.2),dec=clamp(.27+p.Q*.058,.2,.87),cap=fullCapW()*.55;p.weeks=[];let dd=open*exclFrac();for(let i=0;i<20&&dd>cap*.03;i++){p.weeks.push(Math.min(dd,cap));dd*=dec}p.i=0;p.mg=d.fee;p.pd=0;S.cash-=d.fee;led('dealCost',-d.fee);d.paid+=d.fee;
    news('🎟️ '+d.pn+"'s "+p.t+' opens only at Raja Cinemas. Week one: '+cr(p.weeks[0]||0)+'.')}
   else if(d.k==='tv'){S.cash-=d.fee;led('dealCost',-d.fee);d.paid+=d.fee;const t=tvc(),before=t.trp,J=(p.Q/10)*(p.Q/10)*3.2*(1+p.tier*.2)*Math.max(0,1-t.trp/16);t.trp=Math.min(15,t.trp+J);p.gain=+(t.trp-before).toFixed(2);const val=p.gain*(empL('tv'))*.05*era()*21;d.earn+=val;p.val=val;
    news('📺 Raja TV premieres '+d.pn+"'s "+p.t+'. Rating '+before.toFixed(1)+' → '+t.trp.toFixed(1)+'.')}
   else{S.cash-=d.fee;led('dealCost',-d.fee);d.paid+=d.fee;const a=appx(),b0=a.pull,add=(p.Q/10)*(p.Q/10)*(1+p.tier*.2)*6*(1+empL('ott')*.1);a.pull+=add;a.last=aw();const val=add/.12*APRICE[a.pi]*.0023*.6*AEL[a.pi]*70;d.earn+=val;p.val=val;
    news('📱 '+d.pn+"'s "+p.t+' streams only on Raja Play. New sign-ups expected: '+(add/.12*AEL[a.pi]).toFixed(1)+' lakh.')}
   d.films.push(p);if(d.left<=0&&d.k!=='cin')d.done=1}
  // cinema partner films run week by week: you keep 50% of tickets + all food; the studio's 50% is first paid out of the MG
  (d.films||[]).forEach(p=>{if(p.k!=='cin'||p.i==null||p.i>=p.weeks.length)return;const g=p.weeks[p.i]*seatShare();p.i++;const mine=g*.5+g*.3*(cine().fnb?1.3:1),theirs=g*.5;p.pd+=theirs;let extra=0;if(p.pd>p.mg){extra=Math.min(theirs,p.pd-p.mg)}
   S.cash+=mine-extra;led('dealRev',mine);if(extra)led('dealCost',-extra);d.earn+=mine;d.paid+=extra;if(S.biz)S.biz.y.cin+=mine-extra;p.gross=(p.gross||0)+g;
   if(p.i>=p.weeks.length)news(d.pn+"'s "+p.t+' ends its Raja Cinemas run with '+cr(p.gross)+'.')});
  if(d.k==='cin'&&d.left<=0&&d.films.every(p=>p.i>=p.weeks.length))d.done=1})}
function seatShare(){if(S.ssW===aw())return S.ss;let own=0,par=0;S.runs.forEach(r=>{const f=S.films.find(x=>x.id===r.id);if(f&&r.i&&f.excl==='cin')own+=f.weeks[r.i-1]||0});deals().forEach(d=>(d.films||[]).forEach(p=>{if(p.k==='cin'&&p.i!=null&&p.i<p.weeks.length)par+=p.weeks[p.i]}));
 const avail=Math.max(0,fullCapW()*.6-own);S.ssW=aw();S.ss=par>avail?avail/par:1;return S.ss}
function dealAccept(id){const o=doffs().find(x=>x.id===id);if(!o)return;if(!DK[o.k].own())return toast(DK[o.k].why);S.dOff=doffs().filter(x=>x!==o);o.start=aw();o.nx=aw()+Math.round(rnd(3,8));deals().push(o);news('You sign a deal with '+o.pn+'.');toast('🤝 Deal signed with '+o.pn);save()}
function dealDecline(id){S.dOff=doffs().filter(x=>x.id!==id);save()}
function dealCancel(id){const d=deals().find(x=>x.id===id);if(!d||d.done)return;const pen=d.fee;if(S.cash<pen)return toast('You need '+cr(pen)+' to pay the cancellation fee.');S.cash-=pen;led('dealCost',-pen);d.paid+=pen;d.left=0;d.done=1;news('You cancel the deal with '+d.pn+' and pay '+cr(pen)+'.');save()}
function dealAsk(){if(S.dAsk&&aw()-S.dAsk<8)return toast('Studios need time. Ask again in '+(8-(aw()-S.dAsk))+' weeks.');const o=mkOffer();if(!o)return toast('Own Raja Cinemas (4+ branches), Raja TV or Raja Play first.');S.dAsk=aw();if(doffs().length>=3)S.dOff.shift();doffs().push(o);toast('🤝 '+o.pn+' sent an offer');save()}
const stars=n=>'★'.repeat(n)+'☆'.repeat(5-n);
function offerTxt(o){const k=DK[o.k];return o.k==='cin'?`You pay a minimum guarantee of <b>${cr(o.fee)}</b> per film. You keep 50% of tickets + all food money; the studio's 50% first repays the guarantee, then extra goes to them.`
 :`You pay <b>${cr(o.fee)}</b> per film. ${o.k==='tv'?'Each premiere lifts your TV rating (bigger for better films).':'Each film brings new subscribers to Raja Play.'}`}
function dealCard(){const any=Object.keys(DK).some(k=>DK[k].own());const O=doffs(),A=deals().filter(d=>!d.done),D=deals().filter(d=>d.done).slice(-3);
 return `<div class="card"><h3>🤝 Partner deals</h3><p class="sub">Show other studios' and independent film-makers' films only on your platforms. You pay them up front; you earn from tickets and food, TV ratings or new subscribers. Good films make money, weak ones lose it, so be choosy: too many cinema deals at once fight for the same seats.</p>
 ${!any?'<p class="sub">Own 4 Raja Cinemas branches, Raja TV or Raja Play to get offers.</p>':`<button class="btn alt" data-a="dask">📨 Ask studios for offers</button>`}
 ${O.length?'<div class="lbl">Offers waiting</div>'+O.map(o=>`<div class="pp" style="grid-template-columns:1fr"><div><b>${DK[o.k].ic} ${esc(o.pn)}</b> <small style="color:var(--gd2)">${stars(o.rep)}</small><br><small><b style="color:var(--iv)">${DK[o.k].n}</b> · ${o.indie?'one new film':o.per+' film'+(o.per>1?'s':'')+' a year for '+o.yrs+' years'}<br>${offerTxt(o)}<br>Offer ends in ${o.exp-aw()} weeks.${o.indie?' Indie films are a gamble: some flop, some are sleeper hits.':''}</small>
  <div class="row" style="gap:8px;margin-top:8px"><button class="btn" style="flex:1" data-a="dacc" data-v="${o.id}">Sign deal</button><button class="btn alt" data-a="ddec" data-v="${o.id}">Decline</button></div></div></div>`).join(''):''}
 ${A.length?'<div class="lbl">Active deals</div>'+A.map(d=>{const net=d.earn-d.paid,cur=(d.films||[]).find(p=>p.k==='cin'&&p.i<p.weeks.length);return `<div class="pp" style="grid-template-columns:1fr"><div><b>${DK[d.k].ic} ${esc(d.pn)}</b> <small style="color:var(--gd2)">${stars(d.rep)}</small><br><small>${DK[d.k].n} · ${d.films.length} film${d.films.length===1?'':'s'} so far · ${d.left} to come${cur?'<br>Now showing: <b style="color:var(--iv)">'+esc(cur.t)+'</b> (week '+cur.i+')':''}<br>Paid ${cr(d.paid)} · ${d.k==='cin'?'earned':'value to you about'} ${cr(d.earn)} · <b class="${net>=0?'pos':'neg'}">${net>=0?'+':'−'}${cr(Math.abs(net))}</b></small>
  ${d.left>0?`<div class="row" style="margin-top:6px"><button class="btn alt" style="font-size:12.5px;padding:6px 10px" data-a="dcan" data-v="${d.id}">Cancel (pay ${cr(d.fee)})</button></div>`:''}</div></div>`}).join(''):''}
 ${D.length?'<div class="lbl">Finished deals</div>'+D.map(d=>{const net=d.earn-d.paid;return `<div class="kv"><span>${DK[d.k].ic} ${esc(d.pn)} · ${d.films.length} film${d.films.length===1?'':'s'}</span><b class="${net>=0?'pos':'neg'}">${net>=0?'+':'−'}${cr(Math.abs(net))}</b></div>`}).join(''):''}</div>`}
