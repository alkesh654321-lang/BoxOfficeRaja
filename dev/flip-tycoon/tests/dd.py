import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2);pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:300]))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(800)
        r=await pg.evaluate("""()=>{UI.sheet=null;renderSheet();Object.assign(S.stat,{sold:30,renos:55,master:2,finds:4,duels:1,rented:16,built:6,con:12,kind:1});S.best=300000;S.cash=2e8;S.lv=5;msCheck();
          const q=QUEUE.filter(x=>x.k==='ms');return [deeds(),q.length,q.slice(0,3).map(x=>x.id+':'+x.tier)]}""")
        print('medals from progress: deeds',r)
        await pg.evaluate("()=>{QUEUE=[];UI.tab='jr';render();scrollTo(0,0)}");await pg.wait_for_timeout(200);await pg.screenshot(path='e1.png')
        await pg.evaluate("()=>{UI.tab='city';render();[...document.querySelectorAll('.card')].find(c=>c.classList.contains('sigc')).scrollIntoView()}");await pg.wait_for_timeout(200);await pg.screenshot(path='e2.png')
        await pg.evaluate("()=>{S.ms.flip=3;S.ms.reno=3;openSheet({k:'sig',sk:'golf'})}");await pg.wait_for_timeout(200);await pg.screenshot(path='e3.png')
        r2=await pg.evaluate("()=>{const d0=deeds(),c0=S.cash;sgStart('golf');return [d0,deeds(),Math.round(c0-S.cash),S.sig.golf.st,Math.round((S.sig.golf.end-Date.now())/60000)+' min']}")
        print('build golf: deeds before/after, cost, state, time left',r2)
        await pg.evaluate("()=>{UI.sheet=null;openSheet({k:'sig',sk:'golf'})}");await pg.wait_for_timeout(200);await pg.screenshot(path='e4.png')
        # fast-forward the real clock: pretend 3 hours passed
        r3=await pg.evaluate("()=>{UI.sheet=null;S.sig.golf.end=Date.now()-1000;const nw0=netWorth();QUEUE=[];sgCheck();return [S.sig.golf.st,QUEUE.map(q=>q.k).join(','),Math.round(netWorth()-nw0),sgInc(gSG('golf'))]}")
        print('after 3 real hours: state, popups, net worth change, weekly income',r3)
        await pg.evaluate("()=>{QUEUE=QUEUE.filter(q=>q.k==='sigdone');nextQueue()}");await pg.wait_for_timeout(400);await pg.screenshot(path='e5.png')
        print('errs',errs[:3]);await b.close()
        from PIL import Image
        W=Image.new('RGB',(5*392,850),'white')
        for i in range(5):W.paste(Image.open(f'e{i+1}.png').resize((390,844)),(i*392,0))
        W.save('em.png')
asyncio.run(main())
