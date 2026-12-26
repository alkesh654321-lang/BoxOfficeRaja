/* ===== v4.0 Your headquarters and business identity =====
   HQ: kitchen table → shopfront → office floor → glass HQ → company tower. Move up when your net worth allows; each step costs money and adds a lasting perk.
   Identity: pick a specialty (flipper, landlord, developer, commercial, investor) for real advantages. Change it at most once a year, for a fee. */
const HQT=[{n:'Kitchen table',ic:'🪑',d:'Where every empire starts.',need:0,cost:0},
 {n:'Shopfront office',ic:'🏪',d:'A little office on the high street. Sellers walk in with tips.',need:120000,cost:20000,perk:'One extra house comes up for sale every week'},
 {n:'Office floor',ic:'🏢',d:'A smart floor with your name on the door and a real team.',need:800000,cost:150000,perk:'Buyers offer 2% more: your name is trusted'},
 {n:'Glass headquarters',ic:'🏙️',d:'Your own building on the skyline. Banks take your calls.',need:6000000,cost:1500000,perk:'Banks lend you 15% more'},
 {n:'Company tower',ic:'🌆',d:'A skyscraper with your name on top, seen across the whole city.',need:30000000,cost:10000000,perk:'Buyers offer 4% more (instead of 2%), and your influence in Old Town grows every two months'}];
const IDS={flip:{n:'House flipper',ic:'🔨',d:'Buy cheap, fix fast, sell high.',p:['Renovations cost 10% less','Renovations finish 12% faster']},
 rent:{n:'Rental mogul',ic:'🔑',d:'Build steady income from tenants.',p:['Rents are 12% higher','Steady money even in a downturn']},
 dev:{n:'Property developer',ic:'🏗️',d:'Build from the ground up.',p:['Construction costs 10% less','Buildings finish 12% faster']},
 comm:{n:'Commercial tycoon',ic:'🏬',d:'Hotels, offices, malls and towers.',p:['Commercial buildings earn 18% more']},
 inv:{n:'Real estate investor',ic:'💼',d:'Buy companies and big portfolios.',p:['Rival buyouts cost 15% less','Landmarks and acquired companies earn 15% more']}};
const COMM=['mall','hotel','office','tower','sky','stadium'];
const hqT=()=>S.hq||0;
function idM(k){const i=S.id&&S.id.k;return i==='flip'?(k==='reno'?.9:k==='speed'?.88:1):i==='rent'?(k==='rent'?1.12:1):i==='dev'?(k==='bcost'?.9:k==='bwk'?.88:1):i==='comm'?(k==='comm'?1.18:1):i==='inv'?(k==='buyout'?.85:k==='inv'?1.15:1):1}
function hqOff(){const t=hqT();return t>=4?.04:t>=2?.02:0}
const _taskCostH=taskCost;taskCost=function(){return Math.round(_taskCostH.apply(this,arguments)*idM('reno'))};
const _bCostH=bCost;bCost=function(){return r500(_bCostH.apply(this,arguments)*idM('bcost'))};
const _devIncH=devInc;devInc=function(d,t,ql){const v=_devIncH(d,t,ql);return COMM.includes(t||d.t)?Math.round(v*idM('comm')):v};
const _creditLeftH=creditLeft;creditLeft=function(){return Math.round(_creditLeftH()*(hqT()>=3?1.15:1))};
function hqNext(){const t=hqT();return t<HQT.length-1?HQT[t+1]:null}
function hqUp(){const N=hqNext();if(!N)return;if(netWorth()<N.need)return toast('Reach a net worth of '+money(N.need)+' first.');if(S.cash<N.cost)return toast('You need '+money(N.cost)+' in cash to move.');
 S.cash-=N.cost;S.hq=hqT()+1;S.hqWk=S.wk;paper(`${(S.city&&S.city.n)||'The city'} has a new ${N.n.toLowerCase()}`,`${N.ic} ${N.d}`,'New perk: '+N.perk+'.',N.ic);sfx('cash');save();render()}
function hqTick(){const t=hqT();if(t>=1&&S.market.length<16&&R()<.8){const L=unlockedNB();if(L.length){const h=genHouse(pick(L).id);S.market.push(h)}}
 if(t>=4&&S.wk%8===0&&unlockedNB().some(n=>n.id==='old'))addInf('old',1);
 const N=hqNext();if(N&&!S.hqHint&&netWorth()>=N.need&&S.cash>=N.cost){S.hqHint=hqT()+1;news(`🏢 You can afford to move into a ${N.n.toLowerCase()}. See the Company tab.`)}if(S.hqHint&&S.hqHint<=hqT())S.hqHint=0}
const _nextWeekH=nextWeek;nextWeek=function(){_nextWeekH();try{hqTick()}catch(e){reportErr(e)}};
/* identity */
const ID_COOL=52;function idFee(){return r500(clamp(netWorth()*.02,5000,2e6))}
function idPick(k){if(!IDS[k])return;const cur=S.id;if(cur&&cur.k===k)return;if(cur){if(S.wk-cur.since<ID_COOL)return toast('You can change your specialty in '+(ID_COOL-(S.wk-cur.since))+' weeks.');const f=idFee();if(S.cash<f)return toast('Rebranding costs '+money(f)+'.');S.cash-=f}
 S.id={k,since:S.wk};news(`${IDS[k].ic} Your company is now known as a ${IDS[k].n.toLowerCase()}.`);toast(IDS[k].ic+' You\'re a '+IDS[k].n.toLowerCase()+' now.');UI.sheet=null;renderSheet();render()}
function shHqId(){const cur=S.id&&S.id.k,can=!S.id||S.wk-S.id.since>=ID_COOL;
 return head('Choose your specialty','Every tycoon is known for something. Your specialty gives real advantages.'+(S.id?(can?` Changing costs ${money(idFee())} and is allowed once a year.`:` You can switch again in ${ID_COOL-(S.wk-S.id.since)} weeks${typeof rt==='function'?' ('+rt(ID_COOL-(S.wk-S.id.since))+')':''}.`):' You can change it later, once a year.'))+Object.entries(IDS).map(([k,I])=>`<div class="card idc ${cur===k?'on':''}"><div class="row"><span style="font-size:30px">${I.ic}</span><div style="flex:1"><b>${I.n}</b><small class="sub" style="display:block">${I.d}</small></div></div><ul class="idp">${I.p.map(x=>`<li>${x}</li>`).join('')}</ul>${cur===k?'<div class="tag">✓ Your specialty</div>':`<button class="btn ${S.id?'alt':'go'}" data-a="idpick" data-v="${k}" ${can?'':'disabled'}>${S.id?'Switch to '+I.n.toLowerCase():'Choose '+I.n.toLowerCase()}</button>`}</div>`).join('')+'<div class="btns"><button class="btn alt" data-a="close">Back</button></div>'}
/* Company tab card */
function hqArt(t){const H=[[0,0],[14,22],[14,40],[22,64],[26,96]][t],sky=['#F3E3C3','#EAD9B8','#DCE7F0','#CFE0EE','#C2D8EC'][t];
 return `<svg viewBox="0 0 320 120" class="hqart" aria-hidden="true"><rect width="320" height="120" fill="${sky}"/><rect y="104" width="320" height="16" fill="#9DB48A"/>${[[20,44],[46,30],[70,52],[230,38],[256,60],[284,28]].map(([x,h])=>`<rect x="${x}" y="${104-h}" width="22" height="${h}" fill="#B9C3BD" opacity=".7"/>`).join('')}
 ${t===0?`<rect x="120" y="78" width="80" height="6" rx="2" fill="#8A5A3B"/><rect x="128" y="84" width="5" height="20" fill="#7A4E32"/><rect x="187" y="84" width="5" height="20" fill="#7A4E32"/><rect x="148" y="66" width="24" height="12" rx="2" fill="#2E3A36"/><circle cx="135" cy="74" r="4" fill="#F2B705"/>`:
 `<rect x="${160-H[0]*2}" y="${104-H[1]}" width="${H[0]*4}" height="${H[1]}" fill="${t>=3?'#2F5D70':'#E8E2D6'}" stroke="#2E3A36" stroke-width="1.5"/>${Array.from({length:Math.floor(H[1]/12)},(_,r)=>Array.from({length:Math.max(2,Math.floor(H[0]*4/14))},(_,c)=>`<rect x="${160-H[0]*2+5+c*14}" y="${104-H[1]+6+r*12}" width="8" height="6" fill="${t>=3?'#A9D4E8':'#7FA9C4'}"/>`).join('')).join('')}${t>=1?`<rect x="${160-H[0]*2}" y="${104-H[1]-8}" width="${H[0]*4}" height="8" fill="#133E2F"/><text x="160" y="${104-H[1]-2}" font-size="6" fill="#F1C665" text-anchor="middle" font-family="system-ui" font-weight="700">HQ</text>`:''}${t===4?`<rect x="157" y="${104-H[1]-22}" width="6" height="14" fill="#2E3A36"/><circle cx="160" cy="${104-H[1]-24}" r="3" fill="#E3B04B"/>`:''}`}</svg>`}
function vHQ(){const t=hqT(),T=HQT[t],N=hqNext(),w=netWorth(),I=S.id&&IDS[S.id.k];
 return `<div class="card"><h3>🏢 Your company</h3>${hqArt(t)}<div class="row" style="margin-top:8px"><span style="font-size:26px">${T.ic}</span><div style="flex:1"><b>${T.n}</b><small class="sub" style="display:block">${T.d}</small></div></div>
 ${t>0?`<ul class="idp">${HQT.slice(1,t+1).map(x=>`<li>${x.perk}</li>`).join('')}</ul>`:''}
 ${N?`<div class="hqn"><small class="sub" style="display:block">Next: ${N.ic} <b>${N.n}</b>: ${N.perk.charAt(0).toLowerCase()+N.perk.slice(1)}.</small>${w<N.need?`<div class="bar" style="margin:6px 0"><i style="width:${Math.round(clamp(w/N.need,0,1)*100)}%;background:var(--lawn)"></i></div><small class="sub" style="display:block">Unlocks at a net worth of ${money(N.need)}</small>`:`<button class="btn go" data-a="hqup" style="margin-top:8px;display:block;width:100%" ${S.cash>=N.cost?'':'disabled'}>Move in · ${money(N.cost)}</button>${S.cash<N.cost?`<small class="sub" style="display:block;margin-top:6px">You need ${money(N.cost-S.cash)} more cash.</small>`:''}`}</div>`:'<p class="sub">🏆 You\'ve built the tallest office in town.</p>'}
 <div class="hqn"><div class="row"><span style="font-size:24px">${I?I.ic:'🎯'}</span><div style="flex:1"><b>${I?I.n:'No specialty yet'}</b><small class="sub" style="display:block">${I?I.p.join(' · '):'Pick what your company is known for, and get real advantages.'}</small></div><button class="btn ${I?'alt':'go'}" data-a="hqid" style="width:auto;padding:9px 14px">${I?'Change':'Choose'}</button></div></div></div>`}
const _vCompanyH=vCompany;vCompany=function(){return vHQ()+_vCompanyH()};
document.addEventListener('click',e=>{const el=e.target.closest&&e.target.closest('[data-a]');if(!el)return;const a=el.dataset.a;
 if(a==='hqup'){e.stopImmediatePropagation();hqUp()}else if(a==='hqid'){e.stopImmediatePropagation();openSheet({k:'hqid'})}else if(a==='idpick'){e.stopImmediatePropagation();if(!el.disabled)idPick(el.dataset.v)}},true);
/* 3D: your HQ stands in Old Town */
if(typeof c3items==='function'){const _c3itemsH=c3items;c3items=function(){const it=_c3itemsH(),t=hqT();if(t>=1&&unlockedNB().some(n=>n.id==='old'))it.push({t:'hq',id:'hq'+t,nb:'old',seed:7,m:[null,'com/building-a','com/building-e','com/building-skyscraper-b','com/building-skyscraper-d'][t],tall:t>=4});return it}}
