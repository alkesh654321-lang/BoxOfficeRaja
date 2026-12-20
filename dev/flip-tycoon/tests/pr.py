import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(600)
        await pg.evaluate("()=>{UI.sheet=null;renderSheet();S.cash=500000;const h=genHouse('maple');h.pers='sentimental';h.prom=1;S.market.push(h);buy(h,h.ask,0);window.H=h;for(let i=0;i<7;i++){nextWeek()}QUEUE=[];UI.tab='mine';render();scrollTo(0,0)}")
        await pg.wait_for_timeout(200);await pg.screenshot(path='p1.png')
        await pg.evaluate("()=>openSheet({k:'mine',id:H.id})");await pg.wait_for_timeout(300);await pg.screenshot(path='p2.png')
        await pg.evaluate("()=>{UI.sheet=null;openSheet({k:'sellp',id:H.id})}");await pg.wait_for_timeout(300);await pg.screenshot(path='p3.png')
        await pg.evaluate("()=>{UI.sheet=null;renderSheet();for(let i=0;i<14;i++){nextWeek()}render();openSheet({k:'mine',id:H.id})}");await pg.wait_for_timeout(1500);await pg.screenshot(path='p4.png')
        print('kept',await pg.evaluate("[H.promOk,S.wk,H.promUntil]"),'errs',errs);await b.close()
        from PIL import Image
        W=Image.new('RGB',(4*392,850),'white')
        for i in range(4):W.paste(Image.open(f'p{i+1}.png').resize((390,844)),(i*392,0))
        W.save('pm.png')
asyncio.run(main())
