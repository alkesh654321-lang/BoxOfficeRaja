import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(400)
        await pg.screenshot(path='s0_start.png')
        await pg.click('[data-a=new]');await pg.wait_for_timeout(200)
        await pg.click('[data-a=w][data-k=gen][data-v=rom]');await pg.click('[data-a=w][data-k=top][data-v=col]');await pg.click('[data-a=dice]');await pg.wait_for_timeout(150)
        await pg.screenshot(path='s1_wiz0.png')
        await pg.click('[data-a=wnext]');await pg.wait_for_timeout(150)
        for r in ['hero','heroine','dir','music']:
            el=await pg.query_selector(f'[data-a=cast][data-k={r}]')
            await el.click();await pg.wait_for_timeout(80)
        await pg.screenshot(path='s2_wiz1.png')
        await pg.click('[data-a=wnext]');await pg.wait_for_timeout(150)
        await pg.screenshot(path='s3_wiz2.png',full_page=False)
        await pg.click('[data-a=wstart]');await pg.wait_for_timeout(200)
        await pg.evaluate("()=>{setSpd(0);for(let i=0;i<4;i++)tick()}");await pg.wait_for_timeout(200)
        await pg.screenshot(path='s4_studio.png')
        # run until release
        await pg.evaluate("()=>{let n=0;while(n<40){n++;if(UI.sheet){if(UI.sheet.k==='rel')break;if(UI.sheet.k==='ev'){const p=S.prods[0];EVTS[UI.sheet.e].o[0][1](p)}UI.sheet=null;nextSheet();continue}tick()}renderSheet()}")
        await pg.wait_for_timeout(800);await pg.screenshot(path='s5_release.png')
        await pg.evaluate("()=>{let n=0;UI.sheet=null;while(n<40){n++;if(UI.sheet){if(UI.sheet.k==='final')break;UI.sheet=null;nextSheet();continue}tick()}renderSheet()}")
        await pg.wait_for_timeout(800);await pg.screenshot(path='s6_final.png')
        await pg.evaluate("()=>{UI.sheet=null;$('sheet').innerHTML='';while(S.yr===1995){if(UI.sheet){if(UI.sheet.k==='year')break;UI.sheet=null;nextSheet();continue}tick()}if(!UI.sheet)nextSheet();renderSheet()}")
        await pg.wait_for_timeout(600);await pg.screenshot(path='s7_year.png')
        await pg.evaluate("()=>{UI.sheet=null;$('sheet').innerHTML='';UI.tab='lab';render()}");await pg.screenshot(path='s8_lab.png')
        await pg.evaluate("()=>{UI.tab='films';render()}");await pg.screenshot(path='s9_films.png')
        print(errs);await b.close()
asyncio.run(main())
