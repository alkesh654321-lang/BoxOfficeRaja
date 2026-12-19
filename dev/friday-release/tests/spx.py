import asyncio
from playwright.async_api import async_playwright
FAKE="""window.RajaAds={ready:()=>true,privacyRequired:()=>false,privacyOptions:()=>{},showRewarded:t=>setTimeout(()=>onAdReward(t),50),adFree:()=>{},breakAd:()=>false}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script(FAKE);await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{UI.sheet=null;UI.queue=[];$('sheet').innerHTML='';UI.tab='studio';render()}")
        q="()=>!!document.querySelector('[data-a=spon]')";c0=await pg.evaluate("S.cash")
        await pg.screenshot(path='spx1.png');await pg.click('[data-a=sponx]');await pg.wait_for_timeout(200)
        print('after ✕ shown?',await pg.evaluate(q),'cash unchanged?',await pg.evaluate("S.cash")==c0)
        await pg.evaluate("()=>{for(let i=0;i<13;i++){tick();UI.sheet=null;UI.queue=[]}$('sheet').innerHTML='';render()}");print('13 wks later shown?',await pg.evaluate(q))
        await pg.evaluate("()=>{UI.sheet={k:'menu'};renderSheet()}");await pg.wait_for_timeout(300);await pg.click('[data-a=sponsw]');await pg.wait_for_timeout(200)
        el=await pg.query_selector('text=Sponsor offers');await el.scroll_into_view_if_needed();await pg.screenshot(path='spx2.png')
        await pg.evaluate("()=>{closeSheet();render()}");print('switched off shown?',await pg.evaluate(q))
        print('errs',errs);await b.close()
    from PIL import Image
    W=Image.new('RGB',(800,844),'white')
    for i in range(2):W.paste(Image.open(f'spx{i+1}.png').resize((390,844)),(i*400,0))
    W.save('spxm.png')
asyncio.run(main())
