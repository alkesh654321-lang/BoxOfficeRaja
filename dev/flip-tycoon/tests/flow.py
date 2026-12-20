import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(400)
        await pg.click('[data-a=close]')
        # buy cheapest via UI offer at asking
        await pg.evaluate("()=>{const h=S.market.filter(x=>!x.auc).sort((a,b)=>a.ask-b.ask)[0];openSheet({k:'list',id:h.id})}")
        await pg.evaluate("document.getElementById('ofr').value=document.getElementById('ofr').max")
        await pg.click('[data-a=offer]');await pg.wait_for_timeout(300)
        print('owned',await pg.evaluate("S.owned.length"),'sheet',await pg.evaluate("UI.sheet&&UI.sheet.k"))
        await pg.click('[data-a=plan]');await pg.wait_for_timeout(200)
        for k in ['roof','kitchen','paint','garden','floors']:
            btn=await pg.query_selector(f'[data-a=pl][data-v="{k}:0"]') 
            if btn: await btn.click();await pg.wait_for_timeout(50)
        await pg.screenshot(path='f1.png')
        await pg.click('[data-a=plgo]');await pg.wait_for_timeout(200);await pg.screenshot(path='f2.png');print('state',await pg.evaluate('S.owned[0].state'),await pg.evaluate('S.cash'),await pg.evaluate('JSON.stringify(S.owned[0].plan)'),await pg.evaluate('UI.sheet.k'))
        for i in range(12):
            if not await pg.evaluate("!!document.querySelector('.sheet [data-a=next]')"): await pg.evaluate("UI.sheet=null;openSheet({k:'mine',id:S.owned[0].id})")
            await pg.click('.sheet [data-a=next]');await pg.wait_for_timeout(120)
            k=await pg.evaluate("UI.sheet&&UI.sheet.k")
            if k=='reveal':break
            if k and k!='mine': await pg.click('[data-a=close]')
        print('sheet after weeks',await pg.evaluate("UI.sheet&&UI.sheet.k"))
        await pg.wait_for_timeout(1700);await pg.screenshot(path='f3.png')
        await pg.click('[data-a=sellp]');await pg.wait_for_timeout(200);await pg.screenshot(path='f4.png')
        await pg.click('[data-a=listgo]');await pg.wait_for_timeout(200)
        for i in range(12):
            if await pg.evaluate("S.owned[0]&&S.owned[0].offers&&S.owned[0].offers.length"):break
            await pg.evaluate("UI.sheet=null;renderSheet()");await pg.click('[data-a=next]');await pg.wait_for_timeout(80)
            if await pg.evaluate("!!UI.sheet"): await pg.evaluate("UI.sheet=null;QUEUE=[];renderSheet()")
        await pg.evaluate("()=>openSheet({k:'mine',id:S.owned[0].id})");await pg.wait_for_timeout(200);await pg.screenshot(path='f5.png')
        await pg.click('[data-a=accept]');await pg.wait_for_timeout(300);await pg.screenshot(path='f6.png')
        print('flips',await pg.evaluate("S.flips"),'profit',await pg.evaluate("S.profit"),'cash',await pg.evaluate("S.cash"))
        print('errs',errs);await b.close()
        from PIL import Image
        W=Image.new('RGB',(6*400,844),'white')
        for i in range(6):W.paste(Image.open(f'f{i+1}.png').resize((390,844)),(i*400,0))
        W.resize((1800,633)).save('f_all.png')
asyncio.run(main())
