import asyncio
from playwright.async_api import async_playwright
G=[('film','/home/claude/film/index.html'),('bank','/home/claude/bank/index.html'),('car','/home/claude/car/index.html')]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for n,f in G:
            ctx=await b.new_context(viewport={'width':390,'height':844});pg=await ctx.new_page()
            errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.goto('file://'+f);await pg.wait_for_timeout(1500);await pg.screenshot(path=n+'_s.png')
            await pg.wait_for_timeout(1800);gone=await pg.evaluate("!document.getElementById('ss-splash')")
            await pg.screenshot(path=n+'_g.png')
            await pg.reload();await pg.wait_for_timeout(300);again=await pg.evaluate("!!document.getElementById('ss-splash')")
            ctx2=await b.new_context(viewport={'width':390,'height':844});p2=await ctx2.new_page();await p2.goto('file://'+f);await p2.wait_for_timeout(400)
            await p2.mouse.click(195,600);await p2.wait_for_timeout(600);skip=await p2.evaluate("!document.getElementById('ss-splash')")
            print(n,'auto-gone',gone,'shown again same session',again,'tap skips',skip,'title',await pg.title(),'errs',errs)
            await ctx.close();await ctx2.close()
        await b.close()
    from PIL import Image
    W=Image.new('RGB',(1200,844))
    for i,(n,_) in enumerate(G):W.paste(Image.open(n+'_s.png'),(i*400,0))
    W.resize((900,633)).save('splash_all.png')
    W=Image.new('RGB',(1200,844))
    for i,(n,_) in enumerate(G):W.paste(Image.open(n+'_g.png'),(i*400,0))
    W.resize((900,633)).save('game_all.png')
asyncio.run(main())
