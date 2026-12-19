import asyncio,re,base64
from playwright.async_api import async_playwright
src=open('sim.py').read();BOT=re.search(r"BOT=r'''(.*?)'''",src,re.S).group(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        await pg.evaluate(BOT,[7,8,.8])
        url=await pg.evaluate("async()=>{const f=S.films.filter(x=>x.final&&x.v>=4).sort((a,b)=>b.gross-a.gross)[0];f.title='Dil Ka Rishta';return await shareCard(f)}")
        open('card.png','wb').write(base64.b64decode(url.split(',')[1]))
        await pg.evaluate("()=>{UI.queue=[];UI.sheet=null;const f=S.films.find(x=>x.title==='Dil Ka Rishta');shareFilm(f.id)}");await pg.wait_for_timeout(1500)
        print('fallback sheet:',await pg.evaluate("UI.sheet&&UI.sheet.k"),'errs',errs);await b.close()
asyncio.run(main())
