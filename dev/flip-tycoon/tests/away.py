import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2);pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:300]))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(600)
        await pg.evaluate("""()=>{UI.sheet=null;renderSheet();S.lv=3;S.cash=5e6;S.crews=5;const h=genHouse('maple');S.market.push(h);buy(h,h.ask,0);h.plan={kitchen:1,bath:1,garden:1};startReno(h);
          const p=genPlot('lake');S.plots.push(p);const d=buyPlot(p,0);startBuild(d,'apt',0);const p2=genPlot('maple');S.plots.push(p2);const d2=buyPlot(p2,0);startBuild(d2,'home',0);save()}""")
        wk0=await pg.evaluate("S.wk")
        # simulate: app closed, saved 20 minutes ago -> write save with old timestamp, then open in a NEW page (no pagehide overwrite)
        await pg.evaluate("()=>{const s=JSON.parse(localStorage.getItem(SAVE));s.ts=Date.now()-20*60*1000;localStorage.setItem(SAVE,JSON.stringify(s))}")
        pg2=await ctx.new_page();pg2.on('pageerror',lambda e:errs.append(str(e.stack)[:300]))
        await pg.evaluate("window.removeEventListener('pagehide',()=>{});")
        await pg2.goto('file:///home/claude/flip/index.html');await pg2.wait_for_timeout(900)
        r=await pg2.evaluate("[S.wk,UI.sheet&&UI.sheet.k,UI.sheet&&UI.sheet.items&&UI.sheet.items.map(x=>x.t+' | '+x.s),S.dev.map(d=>d.t+':'+d.state+':'+d.prog+'/'+d.wk),S.owned.map(h=>h.state)]")
        print('game week before',wk0,'after',r)
        await pg2.screenshot(path='aw.png')
        print('errs',errs[:3]);await b.close()
asyncio.run(main())
