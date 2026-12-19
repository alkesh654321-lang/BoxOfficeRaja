import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=1);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(600);await pg.evaluate("hideTitle();UI.sheet=null;UI.queue=[];document.getElementById('sheet').innerHTML=''")
        await pg.wait_for_timeout(500);shots=[]
        for i in range(4):
            await pg.evaluate(f"()=>{{S.office={i};S.name='Rangmanch Films';render()}}");await pg.wait_for_timeout(150)
            e=await pg.query_selector('.offa');await e.screenshot(path=f'/tmp/o{i}.png');shots.append(f'/tmp/o{i}.png')
        await pg.evaluate("()=>{S.office=1;UI.tab='lab';render()}");await pg.wait_for_timeout(200)
        c=await pg.evaluate_handle("document.querySelector('.offa.sm').closest('.card')");await c.as_element().screenshot(path='/tmp/olab.png')
        await pg.evaluate("officeMoment(3)");await pg.wait_for_timeout(900);await pg.screenshot(path='/tmp/omom.png')
        print('errs',errs);await b.close()
        from PIL import Image
        ims=[Image.open(s) for s in shots];W=Image.new('RGB',(ims[0].width*2+10,ims[0].height*2+10),(30,20,50))
        for i,im in enumerate(ims):W.paste(im,((i%2)*(im.width+10),(i//2)*(im.height+10)))
        W.save('/tmp/o_all.png')
asyncio.run(main())
