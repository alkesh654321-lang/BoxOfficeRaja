import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{UI.queue=[];closeSheet();const ts=S.tal.slice(0,3);UI.queue.push({k:'disc',id:ts[0].id},{k:'lvl',l:2},{k:'disc',id:ts[1].id},{k:'disc',id:ts[2].id});nextSheet()}")
        await pg.wait_for_timeout(400);await pg.screenshot(path='paper.png')
        print('first sheet:',await pg.evaluate("UI.sheet.k"),'waiting:',await pg.evaluate("UI.queue.map(q=>q.k)"))
        print('errs',errs);await b.close()
asyncio.run(main())
