/* ================= EXCLUSIVE CINEMA FIX + OLD FILMS ON RAJA TV ================= */
// Share of a normal opening that a chain-only release can reach. Fans travel to your cinemas, so it is more than your share of screens.
function exclFrac(){return clamp(Math.sqrt(chainScreens()/9000)*1.6,0,1)}
// TV rights: films released from 2003 sold their TV rights to another channel for 7 years, unless kept for Raja TV
function tvFree(f){return f.tvOwn||f.excl==='tv'||f.yr<2003||f.tvBack||S.yr>=f.yr+7}
function tvBackCost(f){return f.cost*.22*(1+f.v*.15)*Math.max(.3,(f.yr+7-S.yr)/7)}
function tvAired(f){return (f.tvA||[]).filter(w=>aw()-w<104).length}
function tvJump(f){const t=tvc(),fresh=tvFresh(f),age=S.yr-f.yr,old=age>=25?1.25:age>=12?.9:1,wk=(t.wkN&&t.wkW===aw())?Math.pow(.55,t.wkN):1;
 return (f.Q/10)*(f.Q/10)*(1+f.v*.22)*2.6*(fresh?1.5:1)*Math.pow(.55,tvAired(f))*old*wk}
function tvAir(id,q){const f=S.films.find(x=>x.id===id);if(!f||!empL('tv'))return;if(!tvFree(f))return toast('Another channel owns its TV rights.');if(f.tvL&&aw()-f.tvL<8)return toast('You showed it recently. Wait '+(8-(aw()-f.tvL))+' weeks.');
 const t=tvc(),j=tvJump(f)*(q?.08:1)*Math.max(0,1-t0()/16),fresh=tvFresh(f),old=t.trp;t.trp=Math.min(15,t.trp+j);if(t.wkW!==aw()){t.wkW=aw();t.wkN=0}t.wkN++;f.tvA=(f.tvA||[]).concat(aw());f.tvL=aw();
 const ads=j*empL('tv')*.012*era();S.cash+=ads;led('tvRev',ads);S.biz&&(S.biz.y.tv+=ads);if(!q)news((fresh?'World TV premiere: ':'Raja TV shows ')+f.title+'. Rating '+old.toFixed(1)+' → '+t.trp.toFixed(1)+', ads earn '+cr(ads)+'.');if(q){t.autoLast={n:f.title,j:+(t.trp-old).toFixed(2),w:aw()};}else{toast('📺 '+f.title+' on air! TRP +'+(t.trp-old).toFixed(1));sfx('chime')}save()}
function tvBuy(id){const f=S.films.find(x=>x.id===id),c=tvBackCost(f);if(S.cash<c)return toast('You need '+cr(c)+'.');S.cash-=c;led('rights',-c);f.tvBack=1;news('You buy back the TV rights of '+f.title+' for '+cr(c)+'.');save()}
function tvRow(f){const free=tvFree(f),cool=f.tvL&&aw()-f.tvL<8,n=(f.tvA||[]).length,fresh=tvFresh(f),j=tvJump(f);
 return `<div class="pp" style="grid-template-columns:44px 1fr auto">${typeof poster==='function'?`<div style="width:44px">${poster(f)}</div>`:'<span></span>'}<div><b>${esc(f.title)}</b><small>${f.yr} · ${VERD[f.v]} · ${gI(f.ind).n}<br>${!free?'TV rights with another channel until '+(f.yr+7):fresh?'⭐ Never shown on TV: world premiere!':n?'Shown '+n+' time'+(n>1?'s':'')+(tvAired(f)?' · viewers getting bored':''):'Ready to show'}${free&&!cool?'<br><span style="color:var(--gd2)">TRP +'+j.toFixed(1)+'</span>':''}</small></div>
 ${!free?`<button class="btn alt" style="padding:7px 10px;font-size:12.5px" data-a="tvbuy" data-v="${f.id}">Buy rights<br>${cr(tvBackCost(f))}</button>`:cool?`<small style="color:var(--mu)">Rest ${8-(aw()-f.tvL)} wks</small>`:`<button class="btn" style="padding:8px 12px;font-size:13px" data-a="tvair" data-v="${f.id}">📺 Show</button>`}</div>`}
function shTvlib(s){const fl=S.films.filter(f=>f.final).filter(f=>!s.only||tvFree(f)).sort((a,b)=>tvFree(b)-tvFree(a)||tvJump(b)-tvJump(a)).slice(0,s.n||25);
 return `<div class="row"><h2 style="flex:1">📼 Raja TV film library</h2><button class="btn alt" data-a="close">✕</button></div>
 <p class="sub">Show your old films whenever you want. Hits and films never shown on TV lift ratings the most. Showing the same film again and again bores viewers, and a 25-year-old classic gets a nostalgia boost.</p>
 <div class="kv"><span>Raja TV rating now</span><b>TRP ${tvc().trp.toFixed(1)}</b></div>
 <div class="chips"><button class="chip ${!s.only?'on':''}" data-a="tvf" data-v="0">All films</button><button class="chip ${s.only?'on':''}" data-a="tvf" data-v="1">Ready to show</button></div>
 <div class="ppl">${fl.length?fl.map(tvRow).join(''):'<p class="sub">No finished films yet.</p>'}</div>${S.films.filter(f=>f.final).length>(s.n||25)?`<button class="btn alt" data-a="tvmore">Show more films</button>`:''}`}

/* ---- TV rights choice at every release ---- */
const TVCH=['Sitara Gold','Dhamaka Movies','Filmi Max','Rang Cinema','Josh TV','Cinema Junction'];
function tvFresh(f){return !(f.tvA||[]).length&&f.excl!=='tv'&&!f.satSold&&!(f.tvOwn&&!f.satKept)&&!(f.yr>=2003&&!f.tvOwn&&!f.satHold&&!f.satOff&&f.excl!=='app')}
function tvrSell(s){const f=S.films.find(x=>x.id===s.id);if(!f||!f.satOff)return;s.done=1;S.cash+=f.satOff;led('rights',f.satOff);f.rights+=f.satOff-(f.sat0||0);f.rev+=f.satOff-(f.sat0||0);f.satSold=f.satOff;f.satOff=0;f.satHold=0;news(f.satBy+' buys the TV rights of '+f.title+' for '+cr(f.satSold)+'.');save()}
function tvrKeep(s){const f=S.films.find(x=>x.id===s.id);if(!f||!f.satOff||!empL('tv'))return;s.done=1;f.tvOwn=1;f.satKept=f.sat0||f.satOff;f.satOff=0;f.satHold=0;news(f.title+' will premiere on Raja TV. You turn down '+f.satBy+'.');save()}
function tvrWait(s){const f=S.films.find(x=>x.id===s.id);if(!f||!f.satOff)return;s.done=1;f.satHold=1;news('You hold the TV rights of '+f.title+' until its cinema run ends.');save()}
function tvrLate(f){f.satOff=(f.sat0||f.satOff)*(.5+f.v*.22)*rnd(.9,1.1);f.satBy=pick(TVCH);UI.queue.push({k:'tvr',id:f.id,late:1})}
function tvrTxt(f){return f.satSold?'Sold to '+esc(f.satBy)+' · '+cr(f.satSold):f.satKept?'Kept for Raja TV':f.satHold?'Waiting till the run ends':f.satOff?'Not decided':'—'}
function shTvr(s){const f=S.films.find(x=>x.id===s.id);if(!f)return '';const tv=empL('tv'),late=s.late||f.final,lo=(f.sat0||f.satOff)*.5,hi=(f.sat0||f.satOff)*1.82;
 return `<h2>📡 TV rights: ${esc(f.title)}</h2>
 <div class="row" style="align-items:center;gap:12px"><div style="width:70px">${poster(f)}</div><div style="flex:1"><p class="sub" style="margin:0">${late?`The run is over: <b style="color:var(--iv)">${VERD[f.v]}</b>. ${f.v>=3?'Channels are fighting for it.':'Channels are less keen now.'}`:'Who should show this film on television?'}</p><div class="kv"><span>${esc(f.satBy)} offers</span><b>${cr(f.satOff)}</b></div></div></div>
 <div class="ppl">
 <button class="pp" style="grid-template-columns:1fr" data-a="tvrs"><div><b>💰 Sell to ${esc(f.satBy)}</b><small>Get ${cr(f.satOff)} now. Their channel shows it for 7 years. After that you can show it on Raja TV.</small></div></button>
 ${tv?`<button class="pp" style="grid-template-columns:1fr" data-a="tvrk"><div><b>📺 Keep it for Raja TV</b><small>No cheque. Show the world TV premiere on your channel whenever you want, for a big rating jump and ad money. ${f.v>=3||!late?'Best for hits.':'A flop will not lift ratings much.'}</small></div></button>`:''}
 ${!late?`<button class="pp" style="grid-template-columns:1fr" data-a="tvrw"><div><b>⏳ Decide after the cinema run</b><small>A gamble. If it becomes a hit, channels pay up to ${cr(hi)}. If it flops, maybe only ${cr(lo)}.</small></div></button>`:''}
 </div>${tv?'':'<p class="sub">Buy Raja TV on the Empire tab to keep films for your own channel.</p>'}`}

/* ---- automatic movie nights on Raja TV ---- */
function tvAutoList(){const t=tvc(),age=t.autoAge==null?3:t.autoAge;return S.films.filter(f=>f.final&&tvFree(f)&&S.yr-f.yr>=age&&!(f.tvL&&aw()-f.tvL<8)&&!(t.keepP===1&&tvFresh(f)))}
const t0=()=>tvc().trp;
function tvrSweep(){S.films.forEach(f=>{if(f.satOff&&!f.satHold&&!UI.queue.some(q=>q.k==='tvr'&&q.id===f.id)&&!(UI.sheet&&UI.sheet.k==='tvr'&&UI.sheet.id===f.id))tvrSell({id:f.id})})}
function tvAuto(){tvrSweep();const t=tvc();if(!empL('tv')||!t.auto)return;for(let i=0;i<t.auto;i++){const L=tvAutoList().sort((a,b)=>tvJump(b)-tvJump(a));if(!L.length){if(i===0)t.autoLast={n:null,w:aw()};break}tvAir(L[0].id,1)}}
function tvAutoCard(){const t=tvc(),n=tvAutoList().length,a=t.auto||0,age=t.autoAge==null?3:t.autoAge,la=t.autoLast;
 return `<div class="lbl">🍿 Automatic movie nights</div><p class="sub" style="margin:0">Raja TV picks your best old film each time and plays it by itself. Each film rests 8 weeks between showings. More shows a week means each one lifts ratings a little less.</p>
 <div class="chips">${[[0,'Off'],[1,'1 a week'],[2,'2 a week'],[3,'3 a week']].map(x=>`<button class="chip ${a===x[0]?'on':''}" data-a="tvauto" data-v="${x[0]}">${x[1]}</button>`).join('')}</div>
 ${a?`<div class="chips">${[1,3,5,10].map(y=>`<button class="chip ${age===y?'on':''}" data-a="tvage" data-v="${y}" style="font-size:12.5px;padding:6px 10px">Older than ${y} yr${y>1?'s':''}</button>`).join('')}</div>
 <div class="chips"><button class="chip ${t.keepP===1?'on':''}" data-a="tvkeep" data-v="${t.keepP===1?0:1}">⭐ Save never-shown films for big premieres<small>${t.keepP===1?'on':'off'}</small></button></div>
 <div class="kv"><span>Films ready to play</span><b>${n}</b></div>${la&&aw()-la.w<3?`<div class="kv"><span>Last auto show</span><b>${la.n?esc(la.n)+' · TRP +'+la.j.toFixed(2):'No film was ready'}</b></div>`:''}${!n?'<p class="sub" style="color:var(--mg)">No film is ready right now. Pick a shorter age, wait for films to rest, or buy back TV rights.</p>':''}`:''}`}
