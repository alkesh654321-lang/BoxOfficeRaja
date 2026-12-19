/* ================= ANDROID APP: ADS BRIDGE (only active inside the Play Store app) ================= */
const hasAds=()=>typeof window.RajaAds!=='undefined';
const SPON_GAP=13;
// bigger studios attract bigger brands: amount follows studio level (and inflation)
const SPON_L=[.2,.35,.55,2,6,13,26];
function sponAmt(){return SPON_L[clamp((S.lvl||1)-1,0,6)]*era()}
function sponLeft(){return S.adW==null?0:Math.max(0,SPON_GAP-(aw()-S.adW))}
function sponCard(){if(!hasAds())return '';const left=sponLeft(),rdy=(()=>{try{return RajaAds.ready()}catch(e){return false}})();if(left||!rdy||S.noSpon)return '';
 return `<div class="card" style="border-color:rgba(242,201,76,.45)"><div class="row" style="align-items:center;gap:12px"><div style="font-size:30px">🎁</div><div style="flex:1"><div class="row" style="align-items:center"><b style="flex:1">Sponsor break</b><button class="btn alt" data-a="sponx" aria-label="Not now" style="padding:4px 10px;font-size:14px;min-height:0">✕</button></div><br><small class="sub">Watch a short ad if you like, and a brand pays Raja Films ${cr(sponAmt())}. Bigger studios attract bigger sponsors. Once every ${SPON_GAP} weeks.</small></div></div>
 ${left?`<p class="sub" style="margin:6px 0 0">Next sponsor in ${left} week${left>1?'s':''}.</p>`:`<button class="btn" data-a="spon" ${rdy?'':'disabled style="opacity:.55"'}>${rdy?'▶ Watch ad · +'+cr(sponAmt()):'Loading ad…'}</button>`}</div>`}
function sponSkip(){S.adW=aw();save();toast('Okay! The next sponsor offer comes in '+SPON_GAP+' weeks.');render()}
function sponGo(){if(!hasAds()||sponLeft())return;UI.adSpd=S.spd;setSpd(0);try{RajaAds.showRewarded('sponsor')}catch(e){toast('Ads are not available right now.')}}
window.onAdReward=function(tag){if(tag==='sponsor'&&!sponLeft()){const v=sponAmt();S.cash+=v;led('spon',v);S.adW=aw();try{if(RajaAds.adFree)RajaAds.adFree(15)}catch(e){}news('A sponsor pays '+cr(v)+' for an ad break.');toast('🎁 Sponsor paid '+cr(v)+'!');sfx('cash');save()}if(UI.adSpd)setSpd(UI.adSpd);UI.adSpd=0;render()};
window.onAdFail=function(){toast('No reward this time. The ad did not finish or did not load.');if(UI.adSpd)setSpd(UI.adSpd);UI.adSpd=0;render()};
window.onAdReady=function(){if(UI.tab==='studio'&&!UI.sheet)render()};
let sponWas=false;function sponWatch(){if(!hasAds())return;let r=false;try{r=RajaAds.ready()}catch(e){}const ok=r&&!sponLeft();if(ok&&!sponWas&&UI.tab==='studio'&&!UI.sheet)render();sponWas=ok}
function privCard(){if(!hasAds())return '';let req=false;try{req=RajaAds.privacyRequired()}catch(e){}
 return `<div class="card"><b>Privacy and ads</b><br><small class="sub">Friday Release has no banner or pop-up ads. The only ads are optional Sponsor breaks you choose to watch.</small><div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><a class="btn alt" href="https://alkesh654321-lang.github.io/BoxOfficeRaja/privacy.html" style="text-decoration:none">Privacy policy</a>${req?'<button class="btn alt" data-a="adpriv">Ad choices</button>':''}</div><div class="row" style="align-items:center;margin-top:10px"><div style="flex:1"><b>Sponsor offers</b><br><small class="sub">${S.noSpon?'Off. You will never be offered an ad.':'On. An optional offer appears now and then.'}</small></div><button class="btn alt" data-a="sponsw">${S.noSpon?'Turn on':'Turn off'}</button></div></div>`}

/* ---- version number and what's new ---- */
const GAME_VER='2.5';
const CHANGES=[['2.5','Celebrations! Fireworks, confetti and a shower of coins when your film is a Hit, a HOUSEFULL stamp for Blockbusters, spotlights on awards night. A new title screen outside a packed cinema hall, with your latest film on the marquee. New app icon.'],['2.4','Cleaner Saffron Studio opening screen.'],['2.3','New Saffron Studio logo on the opening screen.'],['2.2','Friday Release is now a Saffron Studio game, with a new studio opening screen. Tap it to skip.'],['2.1','Beautiful new film-making screens: colourful genre and story tiles, industry tiles in each language’s script, and a pinned film bar that always shows your title, genre and story while you choose the cast and budget.'],['2.0','Release calendar and box-office clashes: fight or postpone. Film franchises with Part 2, 3, 4. Guided first film. Share your hit as a poster. The Friday Trade news page. Faster on budget phones; saves when you leave the app.'],['1.9','New name: Friday Release: Studio Empire. Your progress is kept.'],['1.8','Close the Sponsor break with ✕ (it comes back in 13 weeks), or switch sponsor offers off completely in ⚙️ settings.'],['1.7','No banner ads and no pop-up ads. The only ads are optional Sponsor breaks you choose to watch.'],['1.6','Far fewer ads: the bottom banner appears at most twice a day for 3 minutes, and a full-screen ad at most twice a day, only after a verdict, year end or awards.'],['1.5','Watching a sponsor ad hides the bottom banner for 15 minutes. The banner space no longer shows when no ad has loaded.'],['1.4','Sponsor break pays more as your studio level grows: from ₹20 lakh at level 1 to hundreds of crores at level 7.'],['1.3','Sponsor break shows only when an ad is ready. Version numbers and this "What\u2019s new" list.'],
 ['1.2','Realistic cinema occupancy by city tier and season. Exclusive films use real seats. New partner deals with other studios.'],
 ['1.1','Ready for Google Play: banner and sponsor ads, ad consent, privacy policy, Android 16.'],
 ['1.0','First Android app: 210 cinema cities, TV reruns, TV rights choice, charts, profit and loss, balance sheet.']];
function verCard(){return `<div class="card"><small class="sub">Friday Release is a work of fiction. All studios, stars, films and events in the game are made up; any resemblance to real people or films is coincidental.</small></div><div class="card"><div class="row" style="align-items:center"><b style="flex:1">What\u2019s new</b><span class="tag g">Version ${GAME_VER}</span></div>${CHANGES.slice(0,4).map(c=>`<div class="kv" style="align-items:flex-start;gap:10px"><span style="flex:0 0 auto;color:var(--gd2)"><b>v${c[0]}</b></span><small style="text-align:left;flex:1">${c[1]}</small></div>`).join('')}</div>`}
function verCheck(){try{const v=localStorage.getItem('bor_ver');if(v!==GAME_VER){localStorage.setItem('bor_ver',GAME_VER);if(v)setTimeout(()=>toast('Updated to version '+GAME_VER+'. See What\u2019s new in \u2699\ufe0f'),1500)}}catch(e){}}
setTimeout(verCheck,800);

/* ---- full-screen ad only at natural pauses (the app itself enforces max 2 a day) ---- */
const BREAK_AFTER=['final','year','awards'];
(function(){const orig=closeSheet;closeSheet=function(){const k=UI.sheet&&UI.sheet.k;const r=orig.apply(this,arguments);
 if(hasAds()&&BREAK_AFTER.includes(k)&&!UI.sheet&&!UI.queue.length){try{if(RajaAds.breakAd&&RajaAds.breakAd()){UI.brSpd=S.spd;setSpd(0)}}catch(e){}}return r}})();
window.onBreakDone=function(){if(UI.brSpd)setSpd(UI.brSpd);UI.brSpd=0;render()};

/* ---- Trade Paper: several small news items in one page ---- */
function shPaper(s){return `<div style="text-align:center;border-bottom:2px solid var(--gd);padding-bottom:8px;margin-bottom:10px"><div style="font:italic 700 28px/1.1 var(--dsp);color:var(--gd)">The Friday Trade</div><small class="sub">Week ${s.wk}, ${s.yr} · Industry news in brief</small></div>
 ${s.items.map(q=>{if(q.k==='disc'){const t=gTal(q.id);return t?`<button class="pp" data-a="prof" data-v="${t.id}" style="grid-template-columns:52px 1fr"><div class="av" style="background:${t.col};width:48px;height:48px">${face(t,48)}</div><div><b>New discovery: ${esc(t.n)}</b><small>${ROLE_N[t.role]||''} · tap to see the profile</small></div></button>`:''}return ''}).join('')}
 <button class="btn" data-a="close">Back to work</button>`}
