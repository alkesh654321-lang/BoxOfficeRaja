import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{localStorage.clear();fresh();S.cash=20;S.fame=30;render()}")
        await pg.click('[data-a=new]');await pg.click('[data-a=w][data-k=gen][data-v=act]');await pg.click('[data-a=w][data-k=gen2][data-v=com]');await pg.click('[data-a=w][data-k=top][data-v=cop]');await pg.click('[data-a=dice]')
        await pg.wait_for_timeout(400);el=await pg.query_selector('text=Mix with a second genre');await el.scroll_into_view_if_needed();await pg.screenshot(path='m1.png')
        await pg.click('[data-a=wnext]');await pg.click('[data-a=w][data-k=tone][data-v=mass]');await pg.click('[data-a=w][data-k=ing][data-v=item]');await pg.click('[data-a=w][data-k=ing][data-v=villain]');await pg.click('[data-a=w][data-k=ing][data-v=twist]')
        await pg.wait_for_timeout(400);await pg.screenshot(path='m2.png')
        await pg.click('[data-a=wnext]')
        for r in ['hero','heroine','dir','music','writer','cine']:
            el=await pg.query_selector(f'[data-a=cast][data-k={r}]');await el.click()
        await pg.click('[data-a=wnext]');await pg.click('[data-a=wstart]')
        r=await pg.evaluate("""()=>{setSpd(0);let n=0;while(n<80){n++;tick();if(UI.sheet&&UI.sheet.k==='final')break;if(UI.sheet){if(UI.sheet.k==='promo'){const p=S.prods[0];UI.sheet.res=promoRes(p,UI.sheet.st,0)}UI.sheet=null;$('sheet').innerHTML='';nextSheet()}}const f=S.films[0];UI.animFor=null;renderSheet();return [genName(f.gen,f.gen2),f.tone,f.cert,f.ing,f.mfb,VERD[f.v],f.Q]}""")
        print(r)
        await pg.wait_for_timeout(1500);el=await pg.query_selector('text=What the audience said');await el.scroll_into_view_if_needed();await pg.screenshot(path='m3.png')
        print(errs);await b.close()
asyncio.run(main())
