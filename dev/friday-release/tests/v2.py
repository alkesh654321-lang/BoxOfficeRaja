import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{localStorage.clear();fresh();render()}")
        await pg.screenshot(path='v_studio.png')
        await pg.click('[data-a=new]');await pg.click('[data-a=w][data-k=gen][data-v=act]');await pg.click('[data-a=w][data-k=top][data-v=cop]');await pg.click('[data-a=dice]');await pg.click('[data-a=wnext]')
        for r in ['hero','heroine','dir','music','writer','cine']:
            el=await pg.query_selector(f'[data-a=cast][data-k={r}]');await el.click()
        await pg.screenshot(path='v_cast.png')
        await pg.click('[data-a=wnext]');await pg.click('[data-a=wstart]');await pg.evaluate("()=>setSpd(0)")
        # run to first promo
        await pg.evaluate("()=>{let n=0;while(!UI.sheet&&n<30){tick();n++}}")
        k=await pg.evaluate("()=>UI.sheet&&UI.sheet.k");print('sheet',k)
        await pg.screenshot(path='v_promo.png')
        await pg.click('[data-a=promo][data-v="0"]');await pg.wait_for_timeout(200);await pg.screenshot(path='v_promo2.png')
        await pg.evaluate("()=>{let n=0;closeSheet();while(n<60){n++;if(UI.sheet){if(UI.sheet.k==='rel')break;if(UI.sheet.k==='promo'){const p=S.prods.find(q=>q.id===UI.sheet.id);if(p)UI.sheet.res=promoRes(p,UI.sheet.st,0)}if(UI.sheet.k==='ev'){const p=S.prods.find(q=>q.id===UI.sheet.id);if(p)EVTS[UI.sheet.e].o[0][1](p)}UI.sheet=null;nextSheet();continue}tick()}UI.animFor=null;renderSheet()}")
        await pg.wait_for_timeout(1200);await pg.screenshot(path='v_rel_mid.png');await pg.wait_for_timeout(3000);await pg.screenshot(path='v_rel.png')
        await pg.evaluate("()=>{S.office=3;S.films.push(...Array(3).fill(0).map(()=>({...S.films[0],v:4,final:1})));S.un.ind.push('kw','tw');UI.sheet=null;$('sheet').innerHTML='';tick();}")
        await pg.wait_for_timeout(300);await pg.screenshot(path='v_lvl.png')
        await pg.evaluate("()=>{UI.sheet=null;$('sheet').innerHTML='';UI.tab='stars';render()}");await pg.screenshot(path='v_stars.png')
        print(errs);await b.close()
asyncio.run(main())
