import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/car/index.html');await pg.wait_for_timeout(800)
        c=await pg.context.new_cdp_session(pg);await c.send('DOM.enable');await c.send('CSS.enable')
        doc=await c.send('DOM.getDocument',{'depth':-1})
        for sel in ['#title h1','#title .tt p','#title .board b','#title .board small','#title .tgo','.cname','h2','body']:
            try:
                n=await c.send('DOM.querySelector',{'nodeId':doc['root']['nodeId'],'selector':sel})
                f=await c.send('CSS.getPlatformFontsForNode',{'nodeId':n['nodeId']})
                print(sel,[(x['familyName'],x.get('postScriptName')) for x in f['fonts']])
            except Exception as e:print(sel,'err',e)
        await b.close()
asyncio.run(main())
