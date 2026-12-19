import asyncio,sys
from playwright.async_api import async_playwright
F=sys.argv[1] if len(sys.argv)>1 else '/home/claude/bank/orig.html'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file://'+F);await pg.wait_for_timeout(800)
        await pg.screenshot(path='b0.png')
        print(await pg.evaluate("()=>[...document.querySelectorAll('[data-a]')].slice(0,30).map(e=>e.dataset.a+':'+(e.textContent||'').trim().slice(0,30))"))
        print(await pg.evaluate("()=>Object.keys(window.S||{}).slice(0,80).join(',')"))
        print('errs',errs);await b.close()
asyncio.run(main())
