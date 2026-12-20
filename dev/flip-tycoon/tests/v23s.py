import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(500)
        await pg.click('[data-a=scen][data-v=inherit]');await pg.wait_for_timeout(200)
        await pg.evaluate("document.querySelector('.sheet').scrollTop=180");await pg.wait_for_timeout(100);await pg.screenshot(path='y1.png')
        print('inherit',await pg.evaluate("[S.cash,S.owned.length,S.scen]"))
        await pg.click('[data-a=close]');await pg.wait_for_timeout(200)
        await pg.evaluate("""()=>{S.wk=40;S.lv=6;S.cash=3e6;const r=RIVALS[2];const x=rvState(r.id);S.duel={rv:r.id,k:'steal',nb:'maple',bet:15000,c:1,rc:1,until:S.wk+6,p0:0,w0:x.w,f0:0,s0:S.stat.steal-1,b0:x.buys-1,a0:0,n:2};
          for(let i=0;i<7;i++){const h=genHouse(pick(['maple','rust','old']),{wreck:1});S.market.push(h);buy(h,h.ask,0);h.before={c:{...h.c},q:{...h.q}};COMP.forEach(c=>{h.c[c.k]=95;h.q[c.k]=1});h.renoDone=1;h.dsg='farm';h.col='#F3F0E7';sell(h,{id:1,who:'x',amt:r500(trueValue(h)),wk:S.wk})}
          QUEUE=[];UI.sheet=null;UI.tab='market';render();scrollTo(0,0)}""")
        await pg.wait_for_timeout(200);await pg.screenshot(path='y2.png')
        await pg.evaluate("()=>{UI.tab='jr';render();scrollTo(0,0)}");await pg.wait_for_timeout(200);await pg.screenshot(path='y3.png')
        await pg.evaluate("()=>{openSheet({k:'gal',id:S.gal[0].id})}");await pg.wait_for_timeout(1700);await pg.screenshot(path='y4.png')
        await pg.evaluate("()=>{UI.sheet=null;UI.tab='co';render();scrollTo(0,0)}");await pg.wait_for_timeout(200);await pg.screenshot(path='y5.png')
        await pg.evaluate("()=>{const p=genPlot('lake');S.plots.push(p);const d=buyPlot(p,0);startBuild(d,'home',0);d.prog=1;S.bh=[{nb:'lake',wk:S.wk-2},{nb:'lake',wk:S.wk-5}];const p2=genPlot('lake');S.plots.push(p2);const d2=buyPlot(p2,0);S.storyWk=0;for(let i=0;i<300&&!d.her;i++){dramaTick()};QUEUE=QUEUE.filter(q=>q.arc==='her');nextQueue()}");await pg.wait_for_timeout(200);await pg.screenshot(path='y6.png')
        r=await pg.evaluate("()=>{const before=S.cash;document.querySelector('.scrim').click();return [UI.sheet&&UI.sheet.k,UI.sheet&&UI.sheet.must]}");print('must stays',r)
        await pg.click('[data-a=sto][data-v=rep]');await pg.wait_for_timeout(200)
        await pg.evaluate("()=>{UI.sheet=null;QUEUE=[];const d=S.dev.find(q=>q.state==='plot');openSheet({k:'bplan',id:d.id,ql:0})}");await pg.wait_for_timeout(200);await pg.screenshot(path='y7.png')
        await pg.evaluate("()=>{UI.sheet=null;openSheet({k:'perks'})}");await pg.wait_for_timeout(200);await pg.screenshot(path='y8.png')
        print('errs',errs);await b.close()
        from PIL import Image
        W=Image.new('RGB',(4*392,2*850),'white')
        for i in range(8):W.paste(Image.open(f'y{i+1}.png').resize((390,844)),((i%4)*392,(i//4)*850))
        W.save('ym.png')
asyncio.run(main())
