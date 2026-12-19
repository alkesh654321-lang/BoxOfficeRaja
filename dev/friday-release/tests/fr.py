import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        print(await pg.evaluate("""()=>[[4,2],[5,2],[6,2],[5,3],[4,4],[3,5],[3,6]].map(([v,part])=>'parent '+VERD[v]+' -> Part '+part+': hype x'+seqHype({seq:1,parentV:v,part}).toFixed(2)+', quality '+seqQ({seq:1,part}).toFixed(2))"""))
        await b.close()
asyncio.run(main())
