import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(600)
        await pg.evaluate("()=>{document.getElementById('title').remove();UI.sheet=null;UI.queue=[];document.getElementById('sheet').innerHTML='';S.yr=2010;S.emp={tv:2};S.cash=1e5;UI.tab='emp';UI.et='biz';render()}");await pg.wait_for_timeout(400)
        figs=await pg.query_selector_all('.mom.emp');print('pics',len(figs))
        for i,f in enumerate(figs[:4]):
            c=await f.evaluate_handle("e=>e.closest('.card')");await c.as_element().screenshot(path=f'/tmp/e{i}.png')
        await pg.evaluate("buyEmp('park')");await pg.wait_for_timeout(900);await pg.screenshot(path='/tmp/emom.png')
        print('errs',errs);await b.close()
        from PIL import Image
        ims=[Image.open(f'/tmp/e{i}.png') for i in range(min(4,len(figs)))];W=Image.new('RGB',(max(x.width for x in ims)*2+20,max(x.height for x in ims)*2+20),(22,14,44))
        for i,im in enumerate(ims):W.paste(im,((i%2)*(im.width+20),(i//2)*(max(x.height for x in ims)+20)))
        W.save('/tmp/e_all.png')
asyncio.run(main())
