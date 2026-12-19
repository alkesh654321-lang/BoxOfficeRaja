import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/car/index.html');await pg.wait_for_timeout(600);await pg.evaluate("hideTitle();document.getElementById('toast').style.visibility='hidden'")
        await pg.evaluate("()=>{const c=S.market[0];c.acc=1;UI.sheet={k:'list',id:c.id};render()}");await pg.click('[data-a=inspect]');await pg.wait_for_timeout(300)
        await pg.evaluate("document.querySelector('.who.rj').scrollIntoView({block:'center'})");await pg.screenshot(path='r1.png')
        await pg.evaluate("()=>{UI.sheet=null;const c=S.market.slice().sort((a,b)=>a.ask-b.ask)[0];S.cash=1e7;buy(c.id,c.ask);UI.sheet={k:'mine',id:S.cars[0].id};render()}")
        btn=await pg.query_selector('[data-a=repair],[data-a=repairfull],[data-a=fix]')
        if btn:await btn.click();await pg.wait_for_timeout(300)
        await pg.screenshot(path='r2.png')
        await pg.evaluate("()=>{UI.sheet=null;UI.tab='shop';render();[...document.querySelectorAll('.cname')].find(e=>e.textContent.includes('Raju')).scrollIntoView({block:'center'})}");await pg.wait_for_timeout(200);await pg.screenshot(path='r3.png')
        print('errs',errs);await b.close()
        from PIL import Image
        W=Image.new('RGB',(1200,844));[W.paste(Image.open(f'r{i}.png'),((i-1)*400,0)) for i in (1,2,3)];W.save('r_all.png')
asyncio.run(main())
