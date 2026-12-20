import asyncio,json
from playwright.async_api import async_playwright
JS="""()=>{const out={};S=fresh();refill();
for(const n of NB){const res={rep:[],std:[],lux:[],smart:[]};for(let i=0;i<300;i++){const h=genHouse(n.id,{wreck:Math.random()<.25});const buy=sellerFloor(h)*1.01,cl=closing(buy);
 const run=(lv)=>{const x=JSON.parse(JSON.stringify(h));let cost=0,wk=0;COMP.forEach(c=>{let l=lv==='smart'?null:lv;if(lv==='smart'){// choose best of repair/standard/lux by value added per cost
   let best=null;[0,1,2].forEach(L=>{if(!planOK(x,c.k,L))return;const y=JSON.parse(JSON.stringify(x));y.c[c.k]=L===0?Math.max(y.c[c.k],77):L===2?100:95;if(L)y.q[c.k]=Math.max(y.q[c.k],L);y.iss.forEach(s=>{if(s.c===c.k)s.fixed=1});const g=trueValue(y)-trueValue(x)-taskCost(x,c.k,L);if(g>0&&(!best||g>best.g))best={L,g}});l=best?best.L:null}
  if(l===null||l===undefined)return;if(!planOK(x,c.k,l)){if(l===2&&planOK(x,c.k,1))l=1;else return}cost+=taskCost(x,c.k,l);wk+=taskWk(l);x.c[c.k]=l===0?Math.max(x.c[c.k],77):l===2?100:95;if(l)x.q[c.k]=Math.max(x.q[c.k],l);x.iss.forEach(s=>{if(s.c===c.k&&!s.fixed){s.fixed=1;cost+=s.cost*n.ppsf*h.sq*.5}})});
  const v=trueValue(x),sale=v*.97,hold=(wk+4)*v*.00035,profit=sale-agentFee(sale)-buy-cl-cost-hold;return {profit,roi:profit/(buy+cost),wk}};
 res.rep.push(run(0));res.std.push(run(1));res.lux.push(run(2));res.smart.push(run('smart'))}
 const sm=a=>({avg:Math.round(a.reduce((s,x)=>s+x.profit,0)/a.length),roi:+(a.reduce((s,x)=>s+x.roi,0)/a.length*100).toFixed(1),loss:Math.round(a.filter(x=>x.profit<0).length/a.length*100),wk:+(a.reduce((s,x)=>s+x.wk,0)/a.length).toFixed(1)});
 out[n.id]=Object.fromEntries(Object.entries(res).map(([k,a])=>[k,sm(a)]))}return out}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page()
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(400)
        r=await pg.evaluate(JS)
        for k,v in r.items():print(k,v)
        await b.close()
asyncio.run(main())
