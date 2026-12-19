import asyncio,base64
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        await pg.goto('file:///home/claude/bank/index.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(600)
        for k in range(5):
            await pg.evaluate("()=>{UI.sheet=null;endQuarter();}")
            v=await pg.evaluate("S.last.vs")
            if v=='beat' and k>=2: break
        await pg.evaluate("()=>render()");await pg.wait_for_timeout(1500);await pg.screenshot(path='r_res.png')
        url=await pg.evaluate("async()=>await v2Card()");open('r_card.png','wb').write(base64.b64decode(url.split(',')[1]))
        await pg.evaluate("()=>{UI.sheet=null;UI.tab='desk';render();document.getElementById('mn').scrollTop=0}");await pg.wait_for_timeout(300);await pg.screenshot(path='r_desk.png')
        await b.close()
    from PIL import Image
    W=Image.new('RGB',(1240,844),'white')
    W.paste(Image.open('r_res.png').resize((390,844)),(0,0));W.paste(Image.open('r_desk.png').resize((390,844)),(400,0));W.paste(Image.open('r_card.png').resize((430,537)),(805,150))
    W.save('rm.png')
asyncio.run(main())
