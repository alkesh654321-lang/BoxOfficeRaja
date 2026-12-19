import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{UI.queue=[];closeSheet();UI.tab='studio';render()}")
        await pg.click('text=Make a new film');await pg.wait_for_timeout(300);await pg.screenshot(path='g0.png')
        for st in range(4):
            await pg.click('[data-a=gpick]');await pg.wait_for_timeout(200)
            if st==0: await pg.screenshot(path='g1.png')
            if st==2: await pg.screenshot(path='g2.png')
            if st<3: await pg.click('[data-a=wnext]');await pg.wait_for_timeout(200)
        p0=await pg.evaluate("()=>{const p=UI.sheet.p;return {title:p.title,ind:p.ind,gen:p.gen,top:p.top,cast:Object.keys(p.cast).length,tier:p.tier,cost:+prodCost(p).base.toFixed(2),cash:S.cash}}");print('choices',p0)
        btn=await pg.query_selector('[data-a=wstart]');print('start button',await btn.get_attribute('data-a') if btn else None)
        if btn: await btn.click();await pg.wait_for_timeout(300)
        # run until verdict
        r=await pg.evaluate("()=>{let n=0;while(n<80){n++;UI.queue=[];UI.sheet=null;tick();const f=S.films[0];if(f&&f.final)return {title:f.title,v:VERD[f.v],Q:f.Q,gross:+f.gross.toFixed(2),cost:+f.cost.toFixed(2),cash:+S.cash.toFixed(2)}}return {none:S.prods.length}}")
        print('first film result',r)
        print('errs',errs);await b.close()
    from PIL import Image
    W=Image.new('RGB',(1200,844),'white')
    for i,n in enumerate(['g0','g1','g2']):W.paste(Image.open(n+'.png').resize((390,844)),(i*400,0))
    W.save('gm.png')
asyncio.run(main())
