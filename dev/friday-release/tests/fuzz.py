import asyncio,random,sys
from playwright.async_api import async_playwright
async def main(seed,steps):
    random.seed(seed)
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        await pg.evaluate(f"()=>{{localStorage.clear();fresh();S.cash=500;S.fame=50;S.rp=400;S.yr={1995+seed*4};render()}}")
        clicks=0;kinds={}
        for i in range(steps):
            els=await pg.query_selector_all('[data-a]:not([disabled])')
            vis=[]
            for e in els:
                a=await e.get_attribute('data-a')
                if a in ('restart','restart2'):continue
                if await e.is_visible():vis.append((e,a))
            if not vis or random.random()<.08:
                await pg.evaluate("()=>{if(!UI.sheet)tick()}");continue
            e,a=random.choice(vis);kinds[a]=kinds.get(a,0)+1
            try:
                if a=='dice':
                    pass
                await e.click(timeout=1500);clicks+=1
            except Exception as ex: pass
            t=await pg.query_selector('#ttl')
            if t and random.random()<.5:
                try: await t.fill('Test '+str(i))
                except: pass
        st=await pg.evaluate("()=>[S.yr,S.films.length,S.prods.length,Math.round(S.cash),ctr().done||0,cine().br.length]")
        print('seed',seed,'clicks',clicks,'state',st,'errors',errs[:5]);print(sorted(kinds.items(),key=lambda x:-x[1])[:25])
        await b.close()
asyncio.run(main(int(sys.argv[1]),int(sys.argv[2])))
