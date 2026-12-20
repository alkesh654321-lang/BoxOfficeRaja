import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(700)
        await pg.screenshot(path='c0.png')
        await pg.locator('[data-a=close]').last.tap();await pg.wait_for_timeout(200)
        await pg.screenshot(path='c1.png')
        w0=await pg.evaluate("S.wk")
        await pg.evaluate("SPD[1]=150");await pg.locator('[data-a=spd][data-v="1"]').tap()
        await pg.wait_for_timeout(1600);w1=await pg.evaluate("S.wk")
        # open a sheet: time must stop
        await pg.evaluate("()=>openSheet({k:'news'})");await pg.wait_for_timeout(1000);w2=await pg.evaluate("S.wk");await pg.screenshot(path='c2.png')
        await pg.evaluate("()=>{UI.sheet=null;renderSheet()}");await pg.wait_for_timeout(1000);w3=await pg.evaluate("S.wk")
        await pg.evaluate("SPD[1]=1500");await pg.wait_for_timeout(700);await pg.screenshot(path='c3.png')
        await pg.locator('[data-a=spd][data-v="0"]').tap();w4=await pg.evaluate("S.wk");await pg.wait_for_timeout(800);w5=await pg.evaluate("S.wk")
        w6=await pg.evaluate("document.querySelectorAll('[data-a=spd]').length+'btns, next:'+document.querySelectorAll('[data-a=next]').length")
        print('start',w0,'after run',w1,'sheet open',w2,'closed',w3,'paused',w4,w5,'+1',w6,'errs',errs)
        # long run at high speed with sheets auto-closing (simulate player dismissing)
        await pg.evaluate("SPD[1]=60");await pg.locator('[data-a=spd][data-v="1"]').tap()
        for i in range(40):
            await pg.wait_for_timeout(250)
            await pg.evaluate("()=>{if(UI.sheet){if(UI.sheet.must){const b=document.querySelector('#sh [data-a=sto]');b&&b.click()}else{UI.sheet=null;renderSheet();nextQueue()}}}")
        print('weeks after long run',await pg.evaluate("S.wk"),'errs',errs[:3])
        await b.close()
        from PIL import Image
        W=Image.new('RGB',(4*392,850),'white')
        for i in range(4):W.paste(Image.open(f'c{i}.png').resize((390,844)),(i*392,0))
        W.save('cm.png')
asyncio.run(main())
