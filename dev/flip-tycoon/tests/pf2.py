import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2);pg=await ctx.new_page()
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(800)
        await pg.evaluate("""()=>{UI.sheet=null;S.lv=3;S.cash=3e6;for(let i=0;i<5;i++){const h=genHouse('maple');S.market.push(h);buy(h,h.ask,0);h.rc=123456+i}S.market[0].rc=99999;save()}""")
        pg2=await ctx.new_page();errs=[];pg2.on('pageerror',lambda e:errs.append(str(e)[:200]))
        await pg2.goto('file:///home/claude/flip/index.html');await pg2.wait_for_timeout(900)
        r=await pg2.evaluate("()=>{UI.sheet=null;renderSheet();const o=[];['mine','market'].forEach(t=>{UI.tab=t;render();if(document.getElementById('mn').textContent.includes('Something went wrong'))o.push(t)});UI.tab='mine';render();return [o,S.owned.map(h=>h.rc).join(' ')]}")
        print('broken screens:',r[0],'roof colours now:',r[1],'errs',errs)
        await pg2.screenshot(path='pf2.png');await b.close()
asyncio.run(main())
