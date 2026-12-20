import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(500)
        await pg.evaluate("""()=>{UI.sheet=null;renderSheet();S.wk=30;S.cash=400000;S.lv=1;
          const h=genHouse('maple');h.beds=3;S.market.push(h);buy(h,h.ask,0);h.before={c:{...h.c},q:{...h.q}};h.dsg='farm';h.plan={kitchen:1,bath:1,garden:1,floors:1,paint:0};startReno(h);for(let i=0;i<6;i++){nextWeek()}QUEUE=[];
          window.H=h;render()}""")
        await pg.evaluate("()=>{openSheet({k:'reveal',id:H.id})}");await pg.wait_for_timeout(1700)
        await pg.evaluate("document.querySelector('.sheet').scrollTop=330");await pg.wait_for_timeout(200);await pg.screenshot(path='b1.png')
        await pg.evaluate("()=>{UI.sheet=null;listForSale(H,trueValue(H)*1.03,0);for(let i=0;i<4;i++){S.wk++;offersTick(H)}if(H.offers.filter(o=>o.b).length<2){for(let j=0;j<20&&H.offers.filter(o=>o.b).length<2;j++)bView(H,trueValue(H),1)}H.offers.forEach(o=>o.wk=S.wk);openSheet({k:'mine',id:H.id})}")
        await pg.wait_for_timeout(200)
        await pg.evaluate("[...document.querySelectorAll('.bo')][0].scrollIntoView()");await pg.wait_for_timeout(200);await pg.screenshot(path='b2.png')
        oid=await pg.evaluate("H.offers.find(o=>o.b).id")
        await pg.click(f'[data-a=ctropen][data-v="{oid}"]');await pg.wait_for_timeout(150)
        await pg.click(f'[data-a=ctr][data-v="{oid}:0.03"]');await pg.wait_for_timeout(200)
        await pg.evaluate("[...document.querySelectorAll('.bo')][0].scrollIntoView()");await pg.wait_for_timeout(150);await pg.screenshot(path='b3.png')
        await pg.evaluate("document.querySelector('.views').scrollIntoView()");await pg.wait_for_timeout(150);await pg.screenshot(path='b4.png')
        await pg.evaluate("()=>{UI.sheet=null;const h=genHouse('old');S.market.push(h);buy(h,h.ask,0);openSheet({k:'plan',id:h.id});setTimeout(()=>{[...document.querySelectorAll('.card')].find(c=>c.textContent.includes('Who buys')).scrollIntoView()},50)}");await pg.wait_for_timeout(300);await pg.screenshot(path='b5.png')
        await pg.evaluate("()=>{UI.sheet=null;renderSheet();UI.tab='market';render();scrollTo(0,0)}");await pg.wait_for_timeout(200);await pg.screenshot(path='b6.png')
        print('errs',errs);await b.close()
        from PIL import Image
        W=Image.new('RGB',(3*392,2*850),'white')
        for i in range(6):W.paste(Image.open(f'b{i+1}.png').resize((390,844)),((i%3)*392,(i//3)*850))
        W.save('bm.png')
asyncio.run(main())
