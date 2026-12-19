import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page()
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        r=await pg.evaluate("""()=>{localStorage.clear();fresh();UI.queue=[];const log=[];
          for(let w=0;w<52*6;w++){if(usedSlots()<slots()&&ctr().offers.length){const o=ctr().offers.sort((a,b)=>b.fee/b.wk-a.fee/a.wk)[0],c={};CTYPE[o.k].roles.forEach(r=>{const L=eligible(r,o.ind).filter(t=>!isBusy(t)&&!Object.values(c).includes(t.id)).sort((a,b)=>b.sk-a.sk);if(L[0])c[r]=L[0].id});if(Object.keys(c).length===CTYPE[o.k].roles.length)ctrStart(o,c)}
            tick();while(UI.sheet||UI.queue.length){UI.sheet=null;nextSheet()}if(S.wk===52)log.push([S.yr,+S.cash.toFixed(1),ctr().done,Math.round(ctr().rep)])}return log}""")
        for o in r:print('contracts-only',o)
        await b.close()
asyncio.run(main())
