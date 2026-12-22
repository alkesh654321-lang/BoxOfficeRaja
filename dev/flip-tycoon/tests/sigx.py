# Real taps: every signature window closes with the X and with Back.
import asyncio
from playwright.async_api import async_playwright
async def m():
  async with async_playwright() as p:
    b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844});await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')");await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(600)
    bad=[]
    for k in await pg.evaluate("()=>SIG.map(g=>g.k)"):
      for sel in ['button.x[data-a=close]','button.btn.alt[data-a=close]']:
        await pg.evaluate("k=>{QUEUE=[];UI.sheet=null;openSheet({k:'sig',sk:k})}",k);await pg.wait_for_timeout(250)
        try:await pg.locator(sel).last.click(timeout=4000)
        except Exception as e:bad.append(k+' '+sel+' not tappable')
        await pg.wait_for_timeout(150)
        if not await pg.evaluate('()=>UI.sheet===null'):bad.append(k+' '+sel+' did not close')
    for k in await pg.evaluate("()=>LMK.map(L=>L.k)"):
      for sel in ['button.x[data-a=close]','button.btn.alt[data-a=close]']:
        await pg.evaluate("k=>{QUEUE=[];UI.sheet=null;S.cash=0;S.lmkOn={k,price:9e9,until:S.wk+4};openSheet({k:'lmk',lk:k})}",k);await pg.wait_for_timeout(200)
        try:await pg.locator(sel).last.click(timeout=4000)
        except Exception as e:bad.append(k+' '+sel+' not tappable')
        await pg.wait_for_timeout(150)
        if not await pg.evaluate('()=>UI.sheet===null'):bad.append(k+' '+sel+' did not close')
    print('FAIL '+'; '.join(bad) if bad else 'all signature windows close: errs []');await b.close()
asyncio.run(m())
