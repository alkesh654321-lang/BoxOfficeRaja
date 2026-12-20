import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2);pg=await ctx.new_page()
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(800)
        res=[]
        for mins,mgr in [(3,0),(60,0),(60,3)]:
            r=await pg.evaluate(f"""()=>{{localStorage.clear();S=fresh();syncWorld();refill();UI.sheet=null;QUEUE=[];S.cash=1e6;S.staff={{mgr:{mgr}}};
              for(let i=0;i<3;i++){{const h=genHouse('maple');S.market.push(h);buy(h,h.ask,0);rentOut(h)}}
              const wk=S.owned.reduce((a,h)=>a+h.rent,0),c0=S.cash;S.ts=Date.now()-{mins}*60000;awayCatchUp();const q=QUEUE.find(q=>q.k==='away');
              return [{mins},{mgr},wk,Math.round(S.cash-c0),Math.round((S.cash-c0)/wk),q&&q.items[0].t+' | '+q.items[0].s]}}""")
            res.append(r)
        for r in res:print('away',r[0],'min, manager',r[1],': weekly rent',r[2],'collected',r[3],'=',r[4],'weeks |',r[5])
        await pg.evaluate("()=>{UI.sheet=null;nextQueue()}");await pg.wait_for_timeout(300);await pg.screenshot(path='rent.png');await b.close()
asyncio.run(main())
