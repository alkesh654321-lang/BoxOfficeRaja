import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(600)
        await pg.evaluate("""()=>{UI.sheet=null;renderSheet();S.lv=4;S.cash=8e6;S.wk=40;
          ['home','apt','hotel'].forEach((t,i)=>{const p=genPlot(['maple','lake','hill'][i]);S.plots.push(p);const d=buyPlot(p,0);startBuild(d,t,0);d.prog=d.wk-1-i});
          const p=genPlot('old');S.plots.push(p);buyPlot(p,0);S.crews=5;
          for(let i=0;i<3;i++){const h=genHouse('maple');S.market.push(h);buy(h,h.ask,0)}QUEUE=[];render()}""")
        for i in range(8):
            info=await pg.evaluate("()=>{const r=document.querySelector('header [data-a=next]').getBoundingClientRect();const e=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return [S.wk,e&&(e.id||e.className||e.tagName),UI.sheet&&UI.sheet.k,r.y]}")
            print(i,info)
            try:await pg.locator('header [data-a=next]').tap(timeout=3000)
            except Exception as e:print('TAP FAIL');break
            await pg.wait_for_timeout(100)
        print('errs',errs);await b.close()
asyncio.run(main())
