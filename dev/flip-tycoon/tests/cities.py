import asyncio,re
from playwright.async_api import async_playwright
JS=re.search(r'JS="""(.*?)"""',open('bot.py').read(),re.S).group(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2);pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(700)
        await pg.evaluate(JS,250)
        a=await pg.evaluate("()=>{QUEUE=[];UI.sheet=null;renderSheet();S.lv=6;save();return [S.city.n,S.owned.length,S.dev.length,Math.round(S.cash),S.wk]}");print('city A',a)
        await pg.evaluate("()=>{openSheet({k:'legask'})}");await pg.wait_for_timeout(200);await pg.screenshot(path='ct1.png')
        await pg.click('[data-a=leggo]');await pg.wait_for_timeout(300)
        b2=await pg.evaluate("()=>{UI.sheet=null;renderSheet();QUEUE=[];return [S.city.n,S.owned.length,S.wk,citiesGet().map(c=>c.n+':'+c.wk+':'+c.leg)]}");print('after legacy',b2)
        for i in range(30): await pg.evaluate("()=>{QUEUE=[];nextWeek()}")
        await pg.evaluate("()=>{UI.tab='co';render();document.querySelector('.cityrow').scrollIntoView({block:'center'})}");await pg.wait_for_timeout(200);await pg.screenshot(path='ct2.png')
        await pg.click('.cityrow');await pg.wait_for_timeout(200);await pg.screenshot(path='ct3.png')
        await pg.click('[data-a=citygo2]');await pg.wait_for_timeout(400)
        c=await pg.evaluate("()=>[S.city.n,S.owned.length,S.dev.length,Math.round(S.cash),S.wk,S.legDone,citiesGet().map(c=>c.n+':'+c.wk)]");print('back in A',c)
        # legacy again blocked
        await pg.evaluate("()=>{UI.sheet=null;renderSheet();QUEUE=[];UI.tab='co';render()}")
        pts0=await pg.evaluate("()=>META.pts")
        if await pg.query_selector('[data-a=legask]'):
            await pg.click('[data-a=legask]');await pg.wait_for_timeout(200)
        print('legacy again blocked',await pg.evaluate("()=>[UI.sheet&&UI.sheet.k,META.pts]"),pts0)
        # reset keeps game
        await pg.evaluate("()=>{UI.sheet=null;openSheet({k:'reset'})}");await pg.wait_for_timeout(200)
        await pg.click('#sh [data-a=reset]');await pg.wait_for_timeout(300)
        d=await pg.evaluate("()=>[S.wk,S.owned.length,citiesGet().map(c=>c.n+':'+c.wk)]");print('after reset',d)
        # reload persists
        await pg.reload();await pg.wait_for_timeout(700)
        print('after reload',await pg.evaluate("()=>[S.wk,citiesGet().length]"))
        print('errs',errs);await b.close()
asyncio.run(main())
