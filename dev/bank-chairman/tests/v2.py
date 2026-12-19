import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append('console:'+m.text) if m.type=='error' else None)
        await pg.goto('file:///home/claude/bank/index.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(700)
        print('est',await pg.evaluate("[S.est,S.estQ,S.estN]"))
        await pg.evaluate("()=>{S.day=qLen(S.q)*.5;render()}");await pg.wait_for_timeout(200)
        el=await pg.query_selector('.ecl');await el.scroll_into_view_if_needed();await pg.screenshot(path='v_est.png')
        log=[]
        for k in range(8):
            bdc=await pg.query_selector('.bdc')
            if bdc and k>=2:
                await bdc.scroll_into_view_if_needed();await pg.screenshot(path='v_bd.png');await pg.click('[data-a=bdo] >> nth=0');await pg.wait_for_timeout(200)
            await pg.click('[data-a=next]');await pg.wait_for_timeout(600)
            r=await pg.evaluate("()=>{const r=S.last;return r?{q:qlab(r.q),pat:+r.pat.toFixed(2),est:r.est&&+r.est.toFixed(2),vs:r.vs,sur:r.sur&&+(r.sur*100).toFixed(1),news:S.news.slice(-2),bd:S.bd&&S.bd.cur&&S.bd.cur.k}:null}")
            log.append(r);print(r)
            if k==1: await pg.screenshot(path='v_res.png')
            for c in range(4):
                btn=await pg.query_selector('[data-a=close],[data-a=goplay]')
                if not btn: break
                try: await btn.click(timeout=2000);await pg.wait_for_timeout(250)
                except Exception: break
        print('board log',await pg.evaluate("S.bd&&S.bd.log"),'later',await pg.evaluate("S.bd&&S.bd.later"))
        print('errs',errs[:5]);await b.close()
asyncio.run(main())
