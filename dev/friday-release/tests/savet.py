import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2);pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{localStorage.clear();fresh();S.name='Save Test';for(let i=0;i<60;i++){UI.sheet=null;UI.queue=[];tick()}save();localStorage.setItem('bor1','{broken json')}")
        await pg.reload();await pg.wait_for_timeout(1200)
        r=await pg.evaluate("()=>[S.name,S.yr,S.wk]");print('after corrupt',r)
        await pg.screenshot(path='sv.png')
        # achievements + rivals tab
        await pg.evaluate("()=>{S.films.length||0;UI.tab='films';render()}");await pg.wait_for_timeout(200)
        await pg.evaluate("()=>{S.lastIn=natBO()*.7;UI.tab='rivals';render()}");await pg.wait_for_timeout(200);await pg.screenshot(path='rv.png')
        await pg.evaluate("()=>{UI.sheet={k:'menu'};renderSheet()}");await pg.wait_for_timeout(400);await pg.screenshot(path='mn.png')
        print(errs);await b.close()
asyncio.run(main())
