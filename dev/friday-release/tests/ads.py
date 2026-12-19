import asyncio
from playwright.async_api import async_playwright
FAKE="""window.RajaAds={ready:()=>true,privacyRequired:()=>true,privacyOptions:()=>{window._priv=1},showRewarded:t=>setTimeout(()=>onAdReward(t),50)}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':780},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script(FAKE)
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{UI.sheet=null;UI.queue=[];$('sheet').innerHTML='';UI.tab='studio';render()}")
        await pg.screenshot(path='ad1.png')
        c0=await pg.evaluate("S.cash");await pg.click('[data-a=spon]');await pg.wait_for_timeout(300)
        print('cash',c0,'->',await pg.evaluate("S.cash"),'left',await pg.evaluate("sponLeft()"))
        await pg.screenshot(path='ad2.png')
        await pg.click('[data-a=menu]');await pg.wait_for_timeout(300);await pg.click('[data-a=adpriv]');print('privacy opened',await pg.evaluate("window._priv"))
        await pg.screenshot(path='ad3.png')
        # browser version: no bridge -> no card
        pg2=await b.new_page();await pg2.goto('file:///home/claude/film/index.html');await pg2.wait_for_timeout(300)
        print('card in browser version:',await pg2.evaluate("!!document.querySelector('[data-a=spon]')"))
        print('errs',errs);await b.close()
    from PIL import Image
    W=Image.new('RGB',(1200,780),'white')
    for i in range(3):W.paste(Image.open(f'ad{i+1}.png').resize((390,780)),(i*400,0))
    W.save('adm.png')
asyncio.run(main())
