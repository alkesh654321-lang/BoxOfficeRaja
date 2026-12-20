import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(600)
        await pg.evaluate("""()=>{UI.sheet=null;renderSheet();S.lv=4;S.cash=8e6;S.wk=40;
          ['home','apt','hotel'].forEach((t,i)=>{const p=genPlot(['maple','lake','hill'][i]);S.plots.push(p);const d=buyPlot(p,0);startBuild(d,t,0);d.prog=d.wk-1-i});
          const p=genPlot('old');S.plots.push(p);buyPlot(p,0);S.crews=5;
          for(let i=0;i<3;i++){const h=genHouse('maple');S.market.push(h);buy(h,h.ask,0)}QUEUE=[];render()}""")
        res=[]
        for tab in ['market','mine','city','co','jr']:
            await pg.evaluate(f"()=>{{UI.sheet=null;renderSheet();UI.tab='{tab}';render()}}")
            for i in range(6):
                before=await pg.evaluate("[S.wk,document.querySelector('.brand small').textContent]")
                await pg.locator('header [data-a=next]').tap()
                await pg.wait_for_timeout(80)
                after=await pg.evaluate("[S.wk,document.querySelector('.brand small').textContent,UI.sheet&&UI.sheet.k]")
                if after[0]!=before[0]+1 or ('Week '+str(after[0])) not in after[1]:res.append((tab,before,after))
                if after[2]:
                    await pg.evaluate("()=>{if(UI.sheet&&UI.sheet.must){UI.sheet=null;renderSheet()}}")
        # inside dev sheet next
        await pg.evaluate("()=>{UI.tab='mine';render();let d=S.dev.find(x=>x.state==='build');if(!d){const p=genPlot('maple');S.plots.push(p);d=buyPlot(p,0);S.crews=9;startBuild(d,'apt',0)}openSheet({k:'dev',id:d.id})}")
        t=await pg.evaluate("document.querySelector('.sheet')&&document.querySelector('.sheet').textContent.match(/\\d+ weeks? left/)")
        await pg.locator('.sheet [data-a=next]').first.tap();await pg.wait_for_timeout(80)
        t2=await pg.evaluate("[document.querySelector('.sheet')&&document.querySelector('.sheet').textContent.match(/\\d+ weeks? left/),document.querySelector('.brand small').textContent]")
        print('problems',res[:10]);print('in-sheet',t,t2);print('errs',errs[:5]);await b.close()
asyncio.run(main())
