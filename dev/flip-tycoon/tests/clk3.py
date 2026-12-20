import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context();pg=await ctx.new_page()
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(900)
        print('brand-new player sees:',await pg.evaluate("UI.sheet&&UI.sheet.k"));await b.close()
asyncio.run(main())
