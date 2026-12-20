import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(900)
        print('sheet at start',await pg.evaluate("UI.sheet&&UI.sheet.k"),await pg.evaluate("document.querySelectorAll('[data-a=close]').length"))
        await pg.screenshot(path='k0.png');await b.close()
asyncio.run(main())
