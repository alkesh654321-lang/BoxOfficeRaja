import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(500)
        await pg.evaluate("""()=>{UI.sheet=null;S.wk=60;S.lv=4;S.cash=9e6;S.lmk=[{k:'mill',paid:4e5,v:4.3e5,wk:20},{k:'ranch',paid:6e5,v:6.5e5,wk:30},{k:'diner',paid:4e5,v:4.4e5,wk:40},{k:'theatre',paid:2.4e6,v:2.5e6,wk:50}];S.lmkHeld={castle:{rv:RIVALS[3].id,wk:50}};
          S.lmkOn={k:'vineyard',price:4.6e6,wk:58,until:64};QUEUE=[];render();renderSheet()}""")
        await pg.wait_for_timeout(200);await pg.screenshot(path='l1.png')
        await pg.click('[data-a=lmk][data-v=vineyard]');await pg.wait_for_timeout(300);await pg.screenshot(path='l2.png')
        await pg.click('[data-a=lmkbuy]');await pg.wait_for_timeout(400);await pg.screenshot(path='l3.png')
        await pg.evaluate("()=>{UI.sheet=null;QUEUE=[];renderSheet();UI.tab='city';render();scrollTo(0,0)}");await pg.wait_for_timeout(200)
        await pg.evaluate("document.querySelectorAll('.card')[1].scrollIntoView()");await pg.wait_for_timeout(200);await pg.screenshot(path='l4.png')
        await pg.evaluate("[...document.querySelectorAll('.card')].find(c=>c.textContent.includes('Landmark collection')).scrollIntoView()");await pg.wait_for_timeout(200);await pg.screenshot(path='l5.png')
        r=await pg.evaluate("()=>{const out=[];for(let i=0;i<400;i++){nextWeek();QUEUE=[]};return [S.lmk.length,Object.keys(S.lmkHeld).length,S.lmkOn&&S.lmkOn.k,setDone(SETS[0]),Math.round(lmkIncome())]}")
        print('sim',r,'errs',errs);await b.close()
        from PIL import Image
        W=Image.new('RGB',(5*392,850),'white')
        for i in range(5):W.paste(Image.open(f'l{i+1}.png').resize((390,844)),(i*392,0))
        W.save('lm.png')
asyncio.run(main())
