import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(400)
        await pg.evaluate("""()=>{localStorage.clear();S=fresh();S.lv=4;S.cash=4e6;S.flips=20;S.wk=80;refill();conTick();plotsTick();trendTick();
          for(let i=0;i<5;i++){const h=genHouse(pick(['maple','old','lake']));S.market.push(h);buy(h,h.ask,0)}
          S.rv[0].w=300000;S.amb={top:70,hood:75};S.acq=[{id:'twins',val:160000,inc:200,wk:70}];S.passed=['twins','dana'];QUEUE=[];UI.sheet=null;UI.tab='mine';render()}""")
        n=0
        async def sh(js,wait=300):
            nonlocal n;n+=1
            if js:await pg.evaluate(js)
            await pg.wait_for_timeout(wait);await pg.screenshot(path=f'w{n}.png')
        await sh(None)
        await sh("()=>{const h=S.owned[0];openSheet({k:'plan',id:h.id});h.plan={kitchen:1,bath:1,floors:1};h.dsg=S.trend[h.nb];renderSheet();document.querySelector('.sheet').scrollTop=170}")
        await sh("()=>{UI.sheet=null;const h=S.owned[0];startReno(h);for(let i=0;i<6;i++){nextWeek()};QUEUE=[];const r=S.owned[0];r.reveal=1;openSheet({k:'reveal',id:r.id})}",1800)
        await sh("()=>{UI.sheet=null;openSheet({k:'deal',d:'buyout',amt:5.2e6,who:'Granite Peak Capital'})}")
        await sh("()=>{UI.sheet=null;const h=S.owned[1];h.plan={roof:1};startReno(h);openSheet({k:'crew',id:h.id,t:'The new tiles arrived cracked.',c:4500})}")
        await sh("()=>{UI.sheet=null;UI.tab='city';render();scrollTo(0,1500)}")
        await sh("()=>{openSheet({k:'rival',id:'dana'});S.rv[1].w=1e6;renderSheet();document.querySelector('.sheet').scrollTop=400}")
        # all deal types
        for d in ['mansion','plotbid','film','chain','tipoff','rivalsell']:
            ok=await pg.evaluate(f"()=>{{UI.sheet=null;S.dealWk=-99;const before=QUEUE.length;let t=0;while(QUEUE.length===before&&t<400){{S.dealWk=-99;const r=Math.random;dealsTick();t++}};return QUEUE.map(q=>q.d).join(',')}}")
        print('deals queued',ok[:300])
        await pg.evaluate("()=>{QUEUE.forEach(x=>{try{dealText(x);const s={...x};dealAccept(s)}catch(e){console.log(e)}});QUEUE=[];render()}")
        await pg.evaluate("()=>{S.cash=9e6;buyout('dana');for(let i=0;i<40;i++){nextWeek();QUEUE=[]};render();UI.tab='city';render()}")
        print('acq',await pg.evaluate("S.acq.map(a=>a.id).join(',')+' list:'+richList().length"))
        print('errs',errs);await b.close()
        from PIL import Image
        W=Image.new('RGB',(4*392,2*850),'white')
        for i in range(7):W.paste(Image.open(f'w{i+1}.png').resize((390,844)),((i%4)*392,(i//4)*850))
        W.save('wm.png')
asyncio.run(main())
