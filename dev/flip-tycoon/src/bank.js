/* ===== v4.1.7: credit, bank default and the monthly money report =====
   Credit score S.cs (0-100). A new company starts at 30. Each week in credit adds 1.
   Each week overdrawn costs 8. Borrowing needs a sale or rental on record and a score of 40.
   The bank warns after one overdrawn week, and sells a property at auction every 4 weeks
   that you stay overdrawn. Money flows are written to S.led by month. */
const CS_OK=40;
function creditScore(){return S.cs==null?30:S.cs}
function creditOK(){return creditScore()>=CS_OK&&(S.stat.bought+S.stat.sold+S.stat.rented+S.stat.builds)>=1}
function riskPrem(){const c=creditScore();return c>=70?0:c>=55?.01:c>=40?.02:.035}
/* What the bank does while the company is overdrawn.
   Week 1: warning. Week 2: wages are cut to zero. Every 4 weeks: one property is sold at auction.
   Bankruptcy: cash below the overdraft limit (4 weeks of costs, at least $20k), or 6 overdrawn weeks with nothing left to sell. */
function bankAssets(){return S.owned.length+S.dev.length}
function weeklyCosts(){return salaries()+Math.round(S.debt*eRate()/52)}
function bankWeek(){
 if(S.bk)return;
 if(S.cash<0){S.neg=(S.neg||0)+1;S.cs=Math.max(0,creditScore()-8)}
 else{S.neg=0;if(S.debt>0||S.cash>=5000)S.cs=Math.min(100,creditScore()+1)}
 if(S.neg===1)news('🏦 The bank has noticed you are overdrawn. Get back into credit within 4 weeks, or it will sell one of your properties.');
 if(S.neg===2&&Object.keys(S.staff||{}).some(k=>S.staff[k]>0)){Object.keys(S.staff).forEach(k=>S.staff[k]=0);news('👔 The bank has stopped your staff wages until you are back in credit. Hire again once you are.')}
 if(S.neg>0&&S.neg%4===0&&bankAssets())bankSeize();
 const limit=-Math.max(20000,4*weeklyCosts());
 if((S.cash<limit&&!bankAssets())||(S.neg>=6&&!bankAssets()))bankrupt();
}
function bankrupt(){
 S.bk=1;S.cs=0;news('🏦 Your company is bankrupt. The bank has closed the account. You can start again and keep your legacy points.');
 queue({k:'broke'});
}
function bankSeize(){
 const C=S.owned.map(h=>({o:h,v:trueValue(h),l:h.loan||0,k:'h'})).concat(S.dev.map(d=>({o:d,v:devValue(d),l:d.loan||0,k:'d'})));
 if(!C.length){news('🏦 The bank is threatening to take the company, but you have nothing left to sell.');return}
 C.sort((a,b)=>b.l-a.l||b.v-a.v);const c=C[0],amt=r500(c.v*.75),repay=Math.min(c.l,amt);
 S.debt=Math.max(0,S.debt-repay);S.cash+=amt-repay;led('sales',amt-repay);
 if(c.k==='h')S.owned=S.owned.filter(y=>y!==c.o);else S.dev=S.dev.filter(y=>y!==c.o);
 S.cs=Math.max(0,creditScore()-25);S.stat.seized=(S.stat.seized||0)+1;
 news('🏦 The bank sold '+c.o.addr+' at auction for '+money(amt)+' and kept '+money(repay)+' to clear its loan.');
}
/* money ledger: income is positive, costs are negative. Kept for the last 14 months. */
function led(cat,amt){amt=Math.round(amt||0);if(!amt)return;S.led=S.led||{};const k=gDate();const m=S.led[k]=S.led[k]||{};m[cat]=(m[cat]||0)+amt;
 const ks=Object.keys(S.led);if(ks.length>14)ks.slice(0,ks.length-14).forEach(x=>delete S.led[x])}
const LEDLBL={sales:'Sales (after fees)',rent:'Rent',lmk:'Landmarks',finds:'Finds and deals',interest:'Loan interest',wages:'Staff wages',holding:'Holding costs',reno:'Renovation work',build:'Construction',repairs:'Repairs',buys:'Property purchases (after loan)',loans:'Loan repayments',other:'Other'};
function shMoney(){
 const K=Object.keys(S.led||{}),cur=gDate(),pv=K.length>1?K[K.length-2]:null;
 const cols=[[cur,'This month so far']].concat(pv?[[pv,'Last month']]:[]);
 const tot=m=>{let inc=0,exp=0;Object.values(m||{}).forEach(v=>v>0?inc+=v:exp+=v);return {inc,exp,net:inc+exp}};
 const T=cols.map(c=>tot((S.led||{})[c[0]]));
 let h=head('📊 Money report','Where your money came from and where it went. Costs show in red.');
 h+=`<div class="card"><table style="width:100%;border-collapse:collapse;font-size:14px"><tr><th style="text-align:left;padding:6px 0"></th>${cols.map(c=>`<th style="text-align:right;padding:6px 0">${esc(c[1])}</th>`).join('')}</tr>`;
 Object.keys(LEDLBL).forEach(k=>{const vals=cols.map(c=>((S.led||{})[c[0]]||{})[k]||0);if(!vals.some(v=>v))return;
  h+=`<tr><td style="padding:5px 0">${LEDLBL[k]}</td>${vals.map(v=>`<td style="text-align:right;${v<0?'color:#A3322A':''}">${v?money(v):'–'}</td>`).join('')}</tr>`});
 h+=`<tr style="border-top:1px solid var(--line)"><td style="padding:8px 0"><b>Money in</b></td>${T.map(t=>`<td style="text-align:right"><b>${money(t.inc)}</b></td>`).join('')}</tr>`;
 h+=`<tr><td style="padding:4px 0"><b>Money out</b></td>${T.map(t=>`<td style="text-align:right;color:#A3322A"><b>${money(t.exp)}</b></td>`).join('')}</tr>`;
 h+=`<tr style="border-top:1px solid var(--line)"><td style="padding:8px 0"><b>Net for the month</b></td>${T.map(t=>`<td style="text-align:right"><b>${money(t.net)}</b></td>`).join('')}</tr></table></div>`;
 h+=`<p class="sub">Loan interest is part of money out. Your loan rate is ${(eRate()*100).toFixed(2)}% a year${riskPrem()?', including a risk charge because your credit score is low':''}.</p>`;
 return h+`<div class="btns"><button class="btn" data-a="close">Close</button></div>`;
}
document.addEventListener('click',e=>{const el=e.target.closest&&e.target.closest('[data-a="money"]');if(!el)return;e.stopImmediatePropagation();openSheet({k:'money'})},true);
