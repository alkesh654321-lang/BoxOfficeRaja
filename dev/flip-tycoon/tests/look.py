import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(500)
        await pg.screenshot(path='l0.png')
        await pg.click('[data-a=close]');await pg.wait_for_timeout(200);await pg.screenshot(path='l1.png')
        await pg.click('.lst');await pg.wait_for_timeout(300);await pg.screenshot(path='l2.png')
        await pg.evaluate("document.querySelector('.sheet').scrollTop=2000");await pg.wait_for_timeout(100);await pg.screenshot(path='l3.png')
        print('errs',errs);await b.close()
        from PIL import Image
        W=Image.new('RGB',(4*400,844),'white')
        for i in range(4):W.paste(Image.open(f'l{i}.png').resize((390,844)),(i*400,0))
        W.save('l_all.png')
asyncio.run(main())
