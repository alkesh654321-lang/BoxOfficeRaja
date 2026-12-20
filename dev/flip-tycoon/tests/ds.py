import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(600)
        await pg.evaluate("""()=>{UI.sheet=null;renderSheet();S.lv=3;S.cash=5e6;S.wk=40;const p=genPlot('lake');S.plots.push(p);const d=buyPlot(p,0);d.t='apt';d.ql=0;d.state='done';d.ab=0;d.cost=2e6;d.paid=2e6;d.spent+=2e6;window.D=d;devOffers(d);while(!d.offs.length)devOffers(d);UI.tab='mine';render();openSheet({k:'dev',id:d.id})}""")
        await pg.wait_for_timeout(200)
        await pg.evaluate("[...document.querySelectorAll('.card')].find(c=>c.textContent.includes('Sell to an investor')).scrollIntoView()");await pg.wait_for_timeout(150);await pg.screenshot(path='d1.png')
        # set asking price via slider
        await pg.evaluate("()=>{const el=document.getElementById('dpr');el.value=String(Math.round(devValue(D)*1.1/500)*500);el.dispatchEvent(new Event('input',{bubbles:true}))}")
        await pg.locator('[data-a=dlist]').tap();await pg.wait_for_timeout(150)
        oid=await pg.evaluate("D.offs[0]&&D.offs[0].id")
        if oid:
            await pg.locator(f'[data-a=dctro][data-v="{oid}"]').tap();await pg.wait_for_timeout(100)
            await pg.locator(f'[data-a=dctr][data-v="{await pg.evaluate("D.id")}:{oid}:0.03"]').tap();await pg.wait_for_timeout(150)
        await pg.evaluate("document.querySelector('.bo')&&document.querySelector('.bo').scrollIntoView()");await pg.wait_for_timeout(150);await pg.screenshot(path='d2.png')
        r=[]
        for i in range(6):
            await pg.locator('header [data-a=next]').tap();await pg.wait_for_timeout(120)
            r.append(await pg.evaluate("[S.wk,(D.offs||[]).map(o=>Math.round(o.amt/1000)+'/'+Math.round(o.max/1000)).join(' '),D.ask&&Math.round(D.ask/1000),UI.sheet&&UI.sheet.k]"))
        print(r)
        await pg.screenshot(path='d3.png')
        # house: counter a rival offer
        await pg.evaluate("()=>{UI.sheet=null;const h=genHouse('maple');S.market.push(h);buy(h,h.ask,0);listForSale(h,trueValue(h),0);h.offers=[{id:777,who:'🦈 Big Rick Calloway',rv:'rick',amt:r500(h.price*.95),wk:S.wk}];window.H=h;openSheet({k:'mine',id:h.id})}")
        await pg.locator('[data-a=ctropen][data-v="777"]').tap();await pg.locator('[data-a=ctr][data-v="777:0.03"]').tap();await pg.wait_for_timeout(150)
        print('rival counter',await pg.evaluate("H.offers.map(o=>[o.amt,o.ok,o.say])"))
        await pg.evaluate("document.querySelector('.bo')&&document.querySelector('.bo').scrollIntoView()");await pg.wait_for_timeout(150);await pg.screenshot(path='d4.png')
        print('errs',errs,await pg.evaluate("localStorage.getItem('flipErr')"));await b.close()
        from PIL import Image
        W=Image.new('RGB',(4*392,850),'white')
        for i in range(4):W.paste(Image.open(f'd{i+1}.png').resize((390,844)),(i*392,0))
        W.save('dm.png')
asyncio.run(main())
