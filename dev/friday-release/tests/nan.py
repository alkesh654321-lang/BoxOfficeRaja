import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        print(await pg.evaluate("""()=>{S.yr=2005;const bad=[];CITY.forEach(c=>{const b={c:c.id,sc:SIZES[c.t][0],pol:1,ren:2005,yr:2005};brWeek(b);if(!isFinite(b.occ)||!isFinite(b.lp))bad.push([c.id,c.n,JSON.stringify(c)])});return bad.slice(0,5)}"""))
        print(await pg.evaluate("()=>[typeof natBO, String(natBO).slice(0,300), typeof FEST!=='undefined'?JSON.stringify(FEST).slice(0,300):'nofest']"))
        await b.close()
asyncio.run(main())
