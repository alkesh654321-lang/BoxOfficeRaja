import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/car/index.html');await pg.wait_for_timeout(600);await pg.evaluate("hideTitle();document.getElementById('toast').style.visibility='hidden'")
        await pg.screenshot(path='m1.png');await pg.click('[data-a=munshi]');await pg.wait_for_timeout(400);await pg.screenshot(path='m2.png')
        print('errs',errs);await b.close()
        from PIL import Image
        W=Image.new('RGB',(800,844));W.paste(Image.open('m1.png'),(0,0));W.paste(Image.open('m2.png'),(410,0));W.save('m_all.png')
asyncio.run(main())
