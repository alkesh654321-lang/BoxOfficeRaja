import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{localStorage.clear();fresh();S.cash=200;S.fame=60;S.office=2;ctrGen();render()}")
        await pg.wait_for_timeout(300);el=await pg.query_selector('text=Contract offers');await el.scroll_into_view_if_needed();await pg.screenshot(path='c1.png')
        # multi-starrer via wizard
        await pg.click('[data-a=new]');await pg.click('[data-a=w][data-k=gen][data-v=act]');await pg.click('[data-a=w][data-k=top][data-v=cop]');await pg.click('[data-a=dice]');await pg.click('[data-a=wnext]');await pg.click('[data-a=wnext]')
        for r in ['hero','heroine','dir','music','writer','cine']:
            el=await pg.query_selector(f'[data-a=cast][data-k={r}]');await el.click()
        await pg.click('[data-a=wx][data-v=hero2]');await pg.wait_for_timeout(100)
        el=await pg.query_selector('[data-a=cast][data-k=hero2]');await el.click();await pg.wait_for_timeout(300)
        el=await pg.query_selector('text=Multi-starrer (optional)');await el.scroll_into_view_if_needed();await pg.screenshot(path='c2.png')
        await pg.click('[data-a=wnext]');await pg.click('[data-a=wstart]')
        # take a contract
        await pg.evaluate("()=>{setSpd(0);const o=ctr().offers[0];UI.sheet={k:'ctr',id:o.id};renderSheet()}")
        for i in range(6):
            el=await pg.query_selector('[data-a=ccast]:not(.on)')
            roles=await pg.evaluate("()=>{const o=ctr().offers.find(x=>x.id===UI.sheet.id);return CTYPE[o.k].roles.filter(r=>!(UI.sheet.cast||{})[r])}")
            if not roles: break
            el=await pg.query_selector(f'[data-a=ccast][data-k={roles[0]}]');await el.click();await pg.wait_for_timeout(80)
        await pg.wait_for_timeout(300);await pg.screenshot(path='c3.png')
        await pg.click('[data-a=cstart]')
        r=await pg.evaluate("""()=>{setSpd(0);let n=0,res={};while(n<40){n++;tick();while(UI.sheet){res[UI.sheet.k]=1;if(UI.sheet.k==='cdone'&&!window.CD)window.CD=UI.sheet;if(UI.sheet.k==='final'&&!window.FIN)window.FIN=UI.sheet;if(UI.sheet.k==='ev'&&UI.sheet.m)res.mev=1;UI.sheet=null;nextSheet()}if(window.CD&&window.FIN)break}const f=S.films[0];return {res,mfb:f&&f.mfb,v:f&&VERD[f.v],cast:f&&f.castN,jobs:ctr().jobs.length,rep:ctr().rep}}""")
        print(r)
        await pg.evaluate("()=>{UI.sheet=CD;renderSheet()}");await pg.wait_for_timeout(400);await pg.screenshot(path='c4.png')
        print(errs);await b.close()
asyncio.run(main())
