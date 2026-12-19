import asyncio,random
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        # 1) old save from the original game loads in v2
        pg=await b.new_page(viewport={'width':390,'height':844});await pg.goto('file:///home/claude/bank/orig.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(500)
        for k in range(6):
            await pg.evaluate("()=>{endQuarter();UI.sheet=null;render()}")
        save=await pg.evaluate("localStorage.getItem('bank1')");q0=await pg.evaluate("S.q")
        pg2=await b.new_page(viewport={'width':390,'height':844});errs=[];pg2.on('pageerror',lambda e:errs.append(str(e)))
        await pg2.goto('file:///home/claude/bank/index.html');await pg2.evaluate("s=>{localStorage.setItem('bank1',s)}",save);await pg2.reload();await pg2.wait_for_timeout(600)
        print('old save loads: q',q0,'->',await pg2.evaluate("S.q"),'est',await pg2.evaluate("S.est"),'errs',errs)
        # 2) random taps for 30 quarters
        await pg2.evaluate("localStorage.clear()");await pg2.reload();await pg2.wait_for_timeout(500);random.seed(4)
        for qn in range(30):
            for t in range(12):
                els=await pg2.query_selector_all('[data-a]:not([data-a=askreset]):not([data-a=reset]):not([data-a=endlife]):not([data-a=v2share])')
                if not els: break
                el=random.choice(els)
                try: await el.dispatch_event('click')
                except Exception: pass
            await pg2.evaluate("()=>{UI.sheet=null;if(!S.over&&!(S.me&&S.me.ret))endQuarter();UI.sheet=null;render()}")
        st=await pg2.evaluate("()=>({q:S.q,over:!!S.over,beats:S.beatSt,bd:(S.bd&&S.bd.log||[]).length,eq:Math.round(S.equity),pat:S.last&&+S.last.pat.toFixed(1)})")
        print('after 30 random quarters',st,'errs',errs[:5]);await b.close()
asyncio.run(main())
