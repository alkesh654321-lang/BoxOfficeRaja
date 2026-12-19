import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(800)
        await pg.evaluate("celebrate({v:5,gen:'act'})");await pg.wait_for_timeout(2300);await pg.screenshot(path='/tmp/fx1.png')
        await pg.wait_for_timeout(1300);await pg.screenshot(path='/tmp/fx2.png')
        await pg.evaluate("spotlights();confetti(['#F2C94C','#FFF6D8','#E8B04B','#C9A0FF'],80)");await pg.wait_for_timeout(1200);await pg.screenshot(path='/tmp/fx3.png')
        await pg.wait_for_timeout(8000);print('particles left',await pg.evaluate("FX.p.length"),'raf',await pg.evaluate("FX.raf"))
        print('errs',errs);await b.close()
        from PIL import Image
        W=Image.new('RGB',(1200,844));[W.paste(Image.open(f'/tmp/fx{i}.png'),((i-1)*400,0)) for i in (1,2,3)];W.save('/tmp/fx_all.png')
asyncio.run(main())
