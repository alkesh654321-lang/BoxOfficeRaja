import asyncio,re
from playwright.async_api import async_playwright
src=open('sim.py').read();BOT=re.search(r"BOT=r'''(.*?)'''",src,re.S).group(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        for yrs in [3,8,15,25,35]:
            await pg.evaluate("()=>{localStorage.clear()}");await pg.reload();await pg.wait_for_timeout(300)
            await pg.evaluate(BOT,[7,yrs,.8])
            print(await pg.evaluate("()=>({yr:S.yr,lvl:S.lvl,era:+era().toFixed(2),cash:+S.cash.toFixed(1),worth:+netWorth().toFixed(0),avgFilmCost:+(S.films.slice(-5).reduce((a,f)=>a+f.cost,0)/5).toFixed(1)})"))
        await b.close()
asyncio.run(main())
