import asyncio,sys
from playwright.async_api import async_playwright
WEEKS=int(sys.argv[1]) if len(sys.argv)>1 else 200
JS="""(W)=>{localStorage.clear();S=fresh();refill();const lv=[];let maxDebt=0;
function smartPlan(h){h.plan={};COMP.forEach(c=>{let best=null;[0,1,2].forEach(L=>{if(!planOK(h,c.k,L))return;const y=JSON.parse(JSON.stringify(h));y.c[c.k]=L===0?Math.max(y.c[c.k],77):L===2?100:95;if(L)y.q[c.k]=Math.max(y.q[c.k],L);y.iss.forEach(s=>{if(s.c===c.k)s.fixed=1});const g=trueValue(y)-trueValue(h)-taskCost(h,c.k,L);if(g>0&&(!best||g>best.g))best={L,g}});if(best)h.plan[c.k]=best.L})}
for(let w=0;w<W;w++){
 // sell / plan owned
 S.owned.forEach(h=>{if(h.state==='own'){if(h.renoDone){if(R()<.15&&S.owned.filter(x=>x.state==='rent').length<4)rentOut(h);else listForSale(h,trueValue(h)*1.02,0)}else if(crewsBusy()<S.crews){smartPlan(h);const pc=planCost(h);if(!pc){h.renoDone=1;return}if(pc>S.cash)borrow(pc-S.cash+2000);if(planCost(h)<=S.cash)startReno(h)}}
  if(h.state==='sale'){const o=(h.offers||[]).sort((a,b)=>b.amt-a.amt)[0];if(o&&o.amt>=trueValue(h)*.93)sell(h,o);else if(S.wk-h.listed>4)h.price=r500(h.price*.96)}});
 // buy
 if(S.owned.filter(h=>h.state!=='rent'&&h.state!=='sale').length<S.crews){const cands=S.market.filter(h=>!h.auc).map(h=>{const t=JSON.parse(JSON.stringify(h));smartPlan(t);const cost=planCost(t);Object.entries(t.plan).forEach(([k,l])=>{t.c[k]=l===0?77:l===2?100:95;if(l)t.q[k]=l});const fin=trueValue(t),buy=sellerFloor(h)*1.02;return {h,buy,score:(fin*.92-buy-cost)/(buy+cost),cost}}).filter(x=>x.score>.08&&S.cash+maxLoan(x.buy)>x.buy+closing(x.buy)+x.cost).sort((a,b)=>b.score-a.score);
  if(cands[0]){const c=cands[0];offer(c.h,r500(c.buy),c.buy+closing(c.buy)+c.cost>S.cash)}}
 if(S.cash>CREWC[S.crews]*1.6&&CREWC[S.crews])hireCrew();
 if(S.debt>0&&S.cash>200000)loanPay(S.cash-150000);
 maxDebt=Math.max(maxDebt,S.debt);QUEUE=[];nextWeek();QUEUE.filter(q=>q.k==='level');
 if(lv.length<S.lv)lv.push(S.wk)}
return {wk:S.wk,lv:S.lv,lvAt:lv,flips:S.flips,profit:Math.round(S.profit),worth:Math.round(netWorth()),cash:Math.round(S.cash),debt:Math.round(S.debt),maxDebt:Math.round(maxDebt),crews:S.crews,rent:S.owned.filter(h=>h.state==='rent').length,best:Math.round(S.best),avg:Math.round(S.profit/Math.max(1,S.flips)),losses:S.log.filter(l=>l.profit<0).length}}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(300)
        for run in range(3):
            r=await pg.evaluate(JS,WEEKS);print(r)
        print('errs',errs[:3]);await b.close()
asyncio.run(main())
