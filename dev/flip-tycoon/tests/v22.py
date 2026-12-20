import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(400)
        await pg.evaluate("""()=>{localStorage.clear();S=fresh();syncWorld();S.lv=1;S.cash=150000;S.wk=30;refill();conTick();
          const h=genHouse('maple');S.market.push(h);buy(h,h.ask,0);h.state='sale';h.price=r500(trueValue(h));h.listed=20;h.offers=[{id:1,who:'Ann Lee',amt:h.price-2000,wk:30}];
          S.market[0].rv=RIVALS[0].id;S.market[0].seen=1;S.market[0].rvWk=30;S.market[0].rvAmt=S.market[0].ask;
          S.heat[RIVALS[1].id]=7;S.nem=RIVALS[1].id;S.prof.nb={maple:4};S.prof.offN=4;S.prof.offR=3.3;QUEUE=[];UI.sheet=null;UI.tab='market';UI.nb='all';render();scrollTo(0,0)}""")
        n=0
        async def sh(js,wait=300):
            nonlocal n;n+=1
            if js:await pg.evaluate(js)
            await pg.wait_for_timeout(wait);await pg.screenshot(path=f'x{n}.png')
        await sh(None)
        await sh("()=>{const h=genHouse('old');h.pers='sentimental';h.story=null;S.market.push(h);h.tries=1;h.counter=h.ask-5000;openSheet({k:'list',id:h.id});setTimeout(()=>document.querySelector('.sheet').scrollTop=330,50)}",500)
        await sh("()=>{UI.sheet=null;S.arcs.w={step:0,wk:1,who:'Edith Park',addr:'12 Elm St',nb:'maple'};S.storyWk=0;storyTick();renderSheet();nextQueue()}")
        await sh("()=>{UI.sheet=null;QUEUE=[];S.storyWk=0;nemTaunt(1);nextQueue()}")
        await sh("()=>{UI.sheet=null;QUEUE=[];S.dir.cd=0;S.cash=1000;S.log=[{wk:2,profit:1,addr:'x',sold:1}];rescue();nextQueue()}")
        await sh("()=>{UI.sheet=null;QUEUE=[];UI.tab='co';render();scrollTo(0,250)}")
        await sh("()=>{UI.tab='city';render();scrollTo(0,1150)}")
        print('city',await pg.evaluate("S.city.n+' '+RIVALS.map(r=>r.id).join(',')"))
        print('errs',errs);await b.close()
        from PIL import Image
        W=Image.new('RGB',(4*392,2*850),'white')
        for i in range(7):W.paste(Image.open(f'x{i+1}.png').resize((390,844)),((i%4)*392,(i//4)*850))
        W.save('xm.png')
asyncio.run(main())
