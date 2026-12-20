import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(500)
        await pg.evaluate("document.querySelector('.sheet').scrollTop=400");await pg.wait_for_timeout(200)
        await pg.fill('#asn','Maxine');await pg.dispatch_event('#asn','change');await pg.wait_for_timeout(100)
        await pg.screenshot(path='n1.png')
        await pg.click('[data-a=close]');await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{S.dir.cd=0;S.debt=1000;S.cash=100;S.wk=30;rescue();nextQueue()}");await pg.wait_for_timeout(300)
        await pg.screenshot(path='n2.png')
        await pg.evaluate("()=>{UI.sheet=null;renderSheet();UI.tab='co';render();scrollTo(0,99999)}");await pg.wait_for_timeout(300);await pg.screenshot(path='n3.png')
        print(await pg.evaluate("S.asst"),'errs',errs);await b.close()
        from PIL import Image
        W=Image.new('RGB',(3*392,850),'white')
        for i in range(3):W.paste(Image.open(f'n{i+1}.png').resize((390,844)),(i*392,0))
        W.save('nm.png')
asyncio.run(main())
