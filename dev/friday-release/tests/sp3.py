import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        print(await pg.evaluate("""()=>[[1,1995],[2,1998],[3,2003],[4,2007],[5,2010],[6,2015],[7,2020]].map(([l,y])=>{S.lvl=l;S.yr=y;return 'L'+l+' '+y+': '+cr(sponAmt())})"""))
        await b.close()
asyncio.run(main())
