import asyncio,random,time
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/car/index.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(400)
        await pg.evaluate("window.alert=window.confirm=()=>true");await pg.click("[data-a=tgo]")
        random.seed(3);n=0
        for i in range(500):
            els=await pg.query_selector_all('[data-a]:not([data-a=askreset]):not([data-a=reset]):not([data-a=svload])')
            vis=[e for e in els if await e.is_visible()]
            if not vis:continue
            e=random.choice(vis)
            try:await e.click(timeout=600);n+=1
            except Exception:pass
            if i%40==0:await pg.evaluate("()=>{nextDay();UI.sheet=null;render()}")
        st=await pg.evaluate("({day:S.day,sold:S.sold,alb:Object.keys(S.alb).length,cash:S.cash})");print(st,'clicks',n)
        t=time.time();ms=await pg.evaluate("()=>{const t=performance.now();for(let i=0;i<20;i++){UI.tab=['bazaar','garage','imp','shop'][i%4];render()}UI.sheet={k:'album'};const t2=performance.now();render();return [(t2-t)/20,performance.now()-t2]}")
        print('render ms per tab, album ms',ms);print('errs',errs[:5],len(errs));await b.close()
asyncio.run(main())
