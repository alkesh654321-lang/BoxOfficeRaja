import asyncio,random
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(300);await pg.evaluate('()=>{SPD[1]=40;setSpeed(1)}')
        random.seed(5);n=0
        for i in range(700):
            els=await pg.query_selector_all('[data-a]:not([data-a=askreset]):not([data-a=reset]):not([data-a=scrim])')
            vis=[]
            for e in els:
                try:
                    if await e.is_visible() and await e.is_enabled():vis.append(e)
                except:pass
            if not vis:continue
            nxt=[e for e in vis if await e.get_attribute('data-a')=='next']
            e=random.choice(nxt) if (nxt and random.random()<.25) else random.choice(vis)
            try:await e.click(timeout=800);n+=1
            except Exception:pass
            r=await pg.query_selector('input[type=range]')
            if r and random.random()<.3:
                try:await r.fill(str(await r.get_attribute('max')))
                except:pass
        st=await pg.evaluate("({wk:S.wk,owned:S.owned.length,flips:S.flips,cash:Math.round(S.cash),auc:S.stat.auctions})");print(st,'clicks',n)
        print('errs',errs[:5],len(errs));await b.close()
asyncio.run(main())
