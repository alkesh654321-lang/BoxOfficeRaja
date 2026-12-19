import asyncio,sys,json
from playwright.async_api import async_playwright
F='/home/claude/car/index.html'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file://'+F);await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(500);await pg.evaluate("hideTitle()");await pg.evaluate("hideTitle()")
        print('new player sheet:',await pg.evaluate("UI.sheet&&UI.sheet.k"))
        await pg.evaluate("()=>{const c=S.market.slice().sort((a,b)=>a.ask-b.ask)[0];buy(c.id,c.ask);const k=S.cars[0];setPrice(k.id,r500(value(k)*0.95));UI.sheet=null;render()}")
        for i in range(30):
            await pg.evaluate("()=>{UI.sheet=null;nextDay();UI.sheet=null;render()}")
            if await pg.evaluate("S.offers.length"):break
        await pg.evaluate("()=>{UI.tab='garage';render()}")
        await pg.click('[data-a=garage], [data-a=deal] >> nth=0') if False else None
        await pg.evaluate("()=>{const o=S.offers[0];sell(o.id,o.amt);render()}");await pg.wait_for_timeout(1700);await pg.screenshot(path='s1.png')
        await pg.click('#sold');await pg.wait_for_timeout(200);print('sold hidden:',await pg.evaluate("getComputedStyle(document.getElementById('sold')).display"))
        await pg.evaluate("()=>{for(let i=0;i<12;i++)S.alb[i*3]=[1+i%3,(i-3)*9000];UI.tab='shop';render()}");await pg.wait_for_timeout(200);await pg.screenshot(path='s2.png')
        await pg.click('[data-a=album]');await pg.wait_for_timeout(300);await pg.screenshot(path='s3.png')
        await pg.click('[data-a=close]');await pg.evaluate("document.getElementById('mn').scrollTop=99999");await pg.wait_for_timeout(200);await pg.screenshot(path='s4.png')
        # old save (v1, no alb/ver)
        old=json.loads(await pg.evaluate("JSON.stringify(S)"));[old.pop(k,None) for k in ['alb','albDone','ver']];old['day']=40
        await pg.evaluate("s=>localStorage.setItem('pgb1',s)",json.dumps(old));await pg.reload();await pg.wait_for_timeout(500);await pg.evaluate("hideTitle()")
        print('old player sheet:',await pg.evaluate("UI.sheet&&UI.sheet.k"));await pg.screenshot(path='s5.png')
        # sheet image size check
        await pg.evaluate("()=>{UI.sheet={k:'list',id:S.market[0].id};render()}");print('icar h',await pg.evaluate("document.querySelector('.sheet .icar').getBoundingClientRect().height"))
        # album set complete
        await pg.evaluate("()=>{UI.sheet=null;ALB[3]&&albIds(ALB[3]).forEach(i=>S.alb[i]=[1,1]);delete S.alb[albIds(ALB[3])[0]];}")
        r=await pg.evaluate("()=>{const i=albIds(ALB[3])[0];const c=mkCar(i);c.cost=1000;c.spent=0;c.buyp=1000;c.price=5000;S.cars.push(c);S.offers.push({id:999,car:c.id,who:'Test',amt:5000,w:5000});const c0=S.cash;sell(999,5000);return [S.albDone.cv,S.cash-c0]}")
        print('set done',r)
        print('errs',errs);await b.close()
        from PIL import Image
        W=Image.new('RGB',(400*5,844),'white')
        for i in range(5):W.paste(Image.open(f's{i+1}.png'),(i*400,0))
        W.resize((1000,422)).save('sall.png')
asyncio.run(main())
