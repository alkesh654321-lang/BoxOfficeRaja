import asyncio,time
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append('console:'+m.text) if m.type=='error' else None)
        await pg.goto('file:///home/claude/flip/index.html');await pg.evaluate("localStorage.clear();sessionStorage.clear()");await pg.reload();await pg.wait_for_timeout(4500)
        await pg.screenshot(path='nw0.png')
        print('splash?',await pg.evaluate("!!document.querySelector('#splash,.splash,[id*=spl]')&&getComputedStyle(document.querySelector('#splash,.splash,[id*=spl]')).display"))
        # close welcome
        try:await pg.click('[data-a=close]',timeout=2000)
        except Exception as e:print('no close',e)
        stuck=0;log=[]
        for i in range(80):
            wk=await pg.evaluate("S.wk")
            # if a sheet is open, try to close it the way a player would
            sh=await pg.evaluate("UI.sheet&&UI.sheet.k")
            t=time.time()
            try:
                await pg.locator('header [data-a=next]').tap(timeout=1500)
            except Exception as e:
                log.append(f'{i} wk{wk} sheet={sh} TAP FAIL {str(e)[:80]}')
                # close sheet
                try:
                    btn=pg.locator('#sh .btn').last
                    await btn.tap(timeout=1000)
                except Exception:pass
                continue
            await pg.wait_for_timeout(60)
            wk2=await pg.evaluate("S.wk");dt=time.time()-t
            if wk2!=wk+1:log.append(f'{i} wk{wk}->{wk2} sheet before={sh} after={await pg.evaluate("UI.sheet&&UI.sheet.k")}')
            if dt>0.5:log.append(f'{i} slow {dt:.2f}s')
            sh2=await pg.evaluate("UI.sheet&&UI.sheet.k")
            if sh2:
                try:await pg.locator('#sh .btn').last.tap(timeout=1000)
                except Exception as e:log.append(f'{i} cannot close {sh2}')
        print('\n'.join(log[:40]));print('final wk',await pg.evaluate("S.wk"));print('errs',errs[:5])
        await pg.screenshot(path='nw1.png');await b.close()
asyncio.run(main())
