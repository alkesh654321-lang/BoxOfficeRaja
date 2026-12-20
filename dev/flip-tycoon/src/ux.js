/* =====================================================================
   v2.6.1 UX: fewer interruptions
   Small news slides in as a banner and goes away by itself.
   Tap a banner to open the full story. Big moments still open a window.
   ===================================================================== */
const BANNER=['paper','goal','infl','tip','lost','lmklost'];
let BQ=[],bT=0,bOn=null;
const _qux=queue;queue=function(x){_qux(x);if(BANNER.includes(x.k)||(x.k==='lmk'&&x.ann)||(x.k==='story'&&x.msg)){const i=QUEUE.lastIndexOf(x);if(i>=0)QUEUE.splice(i,1);BQ.push(x);if(!bOn)setTimeout(bannerNext,350)}};
function bText(x){
 if(x.k==='paper')return [x.ic,x.h,x.eff];
 if(x.k==='goal')return ['📋','Contract complete: +'+money(x.rew,false),x.t||''];
 if(x.k==='infl')return ['🏅','You\'re a "'+x.t+'" in '+gNB(x.nb).n,'Buyers there pay '+Math.round(x.b*100)+'% more.'];
 if(x.k==='tip'){const h=S.market.find(q=>q.id===x.id);return ['⭐','Tip of the day',h?h.addr+' in '+gNB(h.nb).n+', about 20% under value.':'An off-market house is waiting.']}
 if(x.k==='lost')return [gRV(x.rv).e,'Too slow!',gRV(x.rv).n+' bought '+x.addr+'.'];
 if(x.k==='lmklost')return [gLM(x.lk).ic,'Landmark gone',gRV(x.rv).n+' bought the '+gLM(x.lk).n.toLowerCase()+'.'];
 if(x.k==='lmk'){const L=gLM(x.lk);return [L.ic,RAR[L.r].n+' landmark for sale!','The '+L.n.toLowerCase()+' in '+gNB(L.nb).n+'. Tap to see it.']}
 if(x.k==='story'&&x.msg)return [x.av,'Message from '+x.who,x.t];
 return ['📰','News','']}
function bannerNext(){const el=$('bn');if(!el)return;if(!BQ.length){bOn=null;el.classList.remove('on');return}
 bOn=BQ.shift();const [ic,t,sub]=bText(bOn);el.innerHTML=`<span class="bi">${ic}</span><span class="bt"><b>${esc(t)}</b>${sub?`<small>${esc(sub)}</small>`:''}</span><span class="bx" aria-hidden="true">›</span>`;el.classList.add('on');
 if(bOn.k==='goal'||bOn.k==='infl')confetti(30);clearTimeout(bT);bT=setTimeout(()=>{el.classList.remove('on');setTimeout(bannerNext,300)},BQ.length?2600:4200)}
function bannerTap(){if(!bOn)return;const x=bOn;clearTimeout(bT);$('bn').classList.remove('on');bOn=null;BQ=[];
 if(x.k==='tip')openSheet({k:'tip',id:x.id});else if(x.k==='lmk')openSheet({k:'lmk',lk:x.lk,ann:1});else if(x.k==='lost'){UI.tab='market';render()}else if(x.k==='story'&&x.msg){openSheet({k:'rival',id:(RIVALS.find(r=>r.n===x.who)||{}).id||S.nem})}else openSheet(x)}
(function(){const d=document.createElement('button');d.id='bn';d.type='button';d.setAttribute('aria-live','polite');d.addEventListener('click',()=>bannerTap());document.body.appendChild(d)})();
