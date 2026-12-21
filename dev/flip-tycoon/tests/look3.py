import asyncio,re
from playwright.async_api import async_playwright
JS=re.search(r'JS="""(.*?)"""',open('bot.py').read(),re.S).group(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=3);pg=await ctx.new_page()
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(700)
        await pg.evaluate(JS,260)
        await pg.evaluate("()=>{QUEUE=[];BQ=[];UI.sheet=null;renderSheet();document.querySelectorAll('.cft').forEach(e=>e.remove());UI.tab='market';render();scrollTo(0,0)}");await pg.wait_for_timeout(300)
        await pg.evaluate("()=>document.querySelectorAll('.cft').forEach(e=>e.remove())")
        await pg.screenshot(path='hd.png',clip={'x':0,'y':0,'width':390,'height':420})
        await b.close()
asyncio.run(main())
