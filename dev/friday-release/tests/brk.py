import asyncio
from playwright.async_api import async_playwright
FAKE="""window._brk=0;window.RajaAds={ready:()=>true,privacyRequired:()=>false,privacyOptions:()=>{},showRewarded:t=>setTimeout(()=>onAdReward(t),50),adFree:m=>{window._free=m},breakAd:()=>{window._brk++;setTimeout(()=>onBreakDone(),60);return true}}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script(FAKE);await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(400)
        r=await pg.evaluate("""async()=>{UI.queue=[];closeSheet();setSpd(2);const s0=window._brk;UI.sheet={k:'menu'};closeSheet();const afterMenu=window._brk-s0;
          const f=S.films[0];UI.sheet={k:'year'};closeSheet();const afterYear=window._brk-s0;const spdDuring=S.spd;await new Promise(r=>setTimeout(r,150));return {afterMenu,afterYear,spdDuring,spdAfter:S.spd}}""")
        print(r);print('errs',errs);await b.close()
asyncio.run(main())
