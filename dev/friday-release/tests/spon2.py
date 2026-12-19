import asyncio
from playwright.async_api import async_playwright
FAKE="""window._rdy=false;window.RajaAds={ready:()=>window._rdy,privacyRequired:()=>false,privacyOptions:()=>{},showRewarded:t=>setTimeout(()=>onAdReward(t),50)}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script(FAKE);await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{UI.sheet=null;UI.queue=[];$('sheet').innerHTML='';UI.tab='studio';render()}")
        q="()=>!!document.querySelector('[data-a=spon]')"
        print('ad not loaded -> card shown?',await pg.evaluate(q))
        await pg.evaluate("()=>{window._rdy=true;onAdReady()}");print('ad loaded -> card shown?',await pg.evaluate(q))
        await pg.click('[data-a=spon]');await pg.wait_for_timeout(300);print('after watching -> card shown?',await pg.evaluate(q))
        await pg.evaluate("()=>{for(let i=0;i<13;i++){tick();UI.sheet=null;UI.queue=[]}$('sheet').innerHTML='';UI.tab='studio';render()}");print('13 weeks later -> card shown?',await pg.evaluate(q))
        await pg.evaluate("()=>{UI.sheet={k:'menu'};renderSheet()}");await pg.wait_for_timeout(300)
        el=await pg.query_selector("text=What’s new");await el.scroll_into_view_if_needed();await pg.screenshot(path='ver.png')
        print('errs',errs);await b.close()
asyncio.run(main())
