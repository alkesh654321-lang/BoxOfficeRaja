import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2);pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{localStorage.clear();fresh();S.name='Old Studio';S.cash=99;for(let i=0;i<20;i++){UI.sheet=null;UI.queue=[];tick()}UI.sheet=null;UI.queue=[];$('sheet').innerHTML='';render()}")
        await pg.screenshot(path='r1.png')
        await pg.click('.gear');await pg.wait_for_timeout(300);await pg.click('[data-a=reset]');await pg.wait_for_timeout(450);await pg.screenshot(path='r2.png')
        await pg.fill('#rname','Dhamaka Studios');await pg.click('[data-a=resetgo]');await pg.wait_for_timeout(300)
        await pg.reload();await pg.wait_for_timeout(500)
        r=await pg.evaluate("()=>[S.name,S.yr,S.wk,S.cash,S.films.length]");print(r)
        await pg.screenshot(path='r3.png');print(errs);await b.close()
asyncio.run(main())
