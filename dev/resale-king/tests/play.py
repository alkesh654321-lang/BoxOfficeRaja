import asyncio,sys
from playwright.async_api import async_playwright
F=sys.argv[1];P=sys.argv[2]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file://'+F);await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(500)
        await pg.click('[data-a=open] >> nth=0');await pg.wait_for_timeout(300);await pg.screenshot(path=P+'a.png')
        await pg.evaluate("()=>{const c=S.market.slice().sort((a,b)=>a.ask-b.ask)[0];buy(c.id,c.ask);render()}");await pg.wait_for_timeout(300);await pg.screenshot(path=P+'b.png')
        await pg.evaluate("()=>{const c=S.cars[0];setPrice(c.id,r500(value(c)*0.98));UI.sheet=null;render()}")
        for i in range(8):
            await pg.evaluate("()=>{UI.sheet=null;nextDay();UI.sheet=null;render()}")
            if await pg.evaluate("S.offers.length"):break
        await pg.evaluate("()=>{UI.tab='garage';UI.sheet=null;render()}");await pg.wait_for_timeout(300);await pg.screenshot(path=P+'c.png')
        await pg.evaluate("()=>{const o=S.offers[0];if(o){sell(o.id,o.amt);render()}}");await pg.wait_for_timeout(500);await pg.screenshot(path=P+'d.png')
        await pg.evaluate("()=>{UI.sheet=null;UI.tab='shop';render()}");await pg.wait_for_timeout(300);await pg.screenshot(path=P+'e.png',full_page=False)
        print('errs',errs);await b.close()
        from PIL import Image
        W=Image.new('RGB',(400*5,844),'white')
        for i,k in enumerate('abcde'):W.paste(Image.open(P+k+'.png'),(i*400,0))
        W.resize((1000,422)).save(P+'all.png')
asyncio.run(main())
