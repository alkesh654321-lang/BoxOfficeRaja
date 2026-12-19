import asyncio,re
from playwright.async_api import async_playwright
src=open('sim.py').read();BOT=re.search(r"BOT=r'''(.*?)'''",src,re.S).group(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        await pg.evaluate(BOT,[7,5,.8])
        await pg.evaluate("()=>{UI.queue=[];UI.sheet=null;$('sheet').innerHTML='';S.guideOff=1;UI.tab='studio';render();UI.sheet={k:'new',st:0,p:newP()};renderSheet()}");await pg.wait_for_timeout(400)
        await pg.click('[data-a=dice]');await pg.wait_for_timeout(150)
        await pg.click('.gtile >> nth=0');await pg.wait_for_timeout(150);await pg.click('[data-k=top] >> nth=3');await pg.wait_for_timeout(200)
        await pg.screenshot(path='w0.png')
        await pg.evaluate("document.querySelector('.shb').scrollTop=700");await pg.wait_for_timeout(200);await pg.screenshot(path='w0s.png')
        await pg.click('[data-a=wnext]');await pg.wait_for_timeout(300);await pg.screenshot(path='w1.png')
        await pg.click('[data-a=wnext]');await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{const p=UI.sheet.p;for(const r of ROLES){const L=castList(r,p).filter(t=>canHire(t));if(L.length)p.cast[r]=L[Math.min(2,L.length-1)].id}renderSheet()}");await pg.wait_for_timeout(200)
        await pg.evaluate("document.querySelector('.shb').scrollTop=900");await pg.wait_for_timeout(200);await pg.screenshot(path='w2.png')
        await pg.click('[data-a=wnext]');await pg.wait_for_timeout(300);await pg.screenshot(path='w3.png')
        print('errs',errs);await b.close()
    from PIL import Image
    n=['w0','w0s','w1','w2','w3'];W=Image.new('RGB',(400*len(n),844),'white')
    for i,x in enumerate(n):W.paste(Image.open(x+'.png').resize((390,844)),(i*400,0))
    W.save('wm.png')
asyncio.run(main())
