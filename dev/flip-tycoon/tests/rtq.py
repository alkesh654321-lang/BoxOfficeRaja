import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(600)
        await pg.evaluate("()=>{UI.sheet=null;renderSheet();S.lv=5;S.cash=9e7;const p=genPlot('lake');S.plots.push(p);const d=buyPlot(p,0);openSheet({k:'bplan',id:d.id,ql:0});window.D=d}")
        await pg.wait_for_timeout(200);await pg.evaluate("[...document.querySelectorAll('.bto')][4].scrollIntoView()");await pg.wait_for_timeout(150);await pg.screenshot(path='r1.png')
        await pg.evaluate("()=>{startBuild(D,'tower',0);UI.sheet=null;openSheet({k:'dev',id:D.id})}");await pg.wait_for_timeout(200);await pg.screenshot(path='r2.png')
        await pg.evaluate("()=>{UI.sheet=null;const h=genHouse('maple');S.market.push(h);buy(h,h.ask,0);h.plan={kitchen:1,bath:1,garden:1,floors:2};startReno(h);UI.tab='mine';render();scrollTo(0,400)}");await pg.wait_for_timeout(200);await pg.screenshot(path='r3.png')
        print('errs',errs,await pg.evaluate("[rt(1),rt(6),rt(30),rt(180),rt(400)]"));await b.close()
        from PIL import Image
        W=Image.new('RGB',(3*392,850),'white')
        for i in range(3):W.paste(Image.open(f'r{i+1}.png').resize((390,844)),(i*392,0))
        W.save('rm.png')
asyncio.run(main())
