import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/car/index.html');await pg.wait_for_timeout(600);await pg.evaluate("hideTitle();document.getElementById('toast').style.visibility='hidden'")
        print(await pg.evaluate("SELLERS.concat(BUYERS,BUYERS_BIKE,BUYERS_CV).map(n=>n+'='+faceKey(n)).join(', ')"))
        await pg.evaluate("()=>{const c=S.market.find(x=>/Mrs|madam/.test(x.seller))||S.market[0];c.seller='Mrs. Banerjee';UI.sheet={k:'list',id:c.id};render()}");await pg.wait_for_timeout(300);await pg.screenshot(path='c1.png')
        await pg.evaluate("()=>{UI.sheet=null;const c=S.market.slice().sort((a,b)=>a.ask-b.ask)[0];buy(c.id,c.ask);const k=S.cars[0];setPrice(k.id,r500(value(k)*0.9));UI.sheet=null;for(let i=0;i<12&&S.offers.length<2;i++){nextDay();UI.sheet=null};UI.tab='garage';render()}")
        await pg.evaluate("()=>{const e=document.querySelector('#mn .who');e&&e.scrollIntoView({block:'center'})}");await pg.wait_for_timeout(200);await pg.screenshot(path='c2.png')
        print('errs',errs);await b.close()
        from PIL import Image
        W=Image.new('RGB',(800,844));W.paste(Image.open('c1.png'),(0,0));W.paste(Image.open('c2.png'),(410,0));W.save('c_all.png')
asyncio.run(main())
