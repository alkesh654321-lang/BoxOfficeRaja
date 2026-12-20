import asyncio,time
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(600)
        await pg.evaluate("()=>{S.lv=3;S.cash=2e6;for(let i=0;i<4;i++){const h=genHouse('maple');S.market.push(h);buy(h,h.ask,0);listForSale(h,trueValue(h),0)}render()}")
        fails=0;musts=0;shots=0;t0=time.time();sheets={}
        for i in range(120):
            wk=await pg.evaluate("S.wk")
            try:await pg.locator('header [data-a=next]').tap(timeout=1200)
            except Exception as e:fails+=1;continue
            await pg.wait_for_timeout(30)
            k=await pg.evaluate("UI.sheet&&(UI.sheet.k+(UI.sheet.must?'!':''))")
            if k:sheets[k]=sheets.get(k,0)+1
            if k and k.endswith('!'):
                musts+=1;await pg.locator('#sh [data-a=sto]').first.tap()
            wk2=await pg.evaluate("S.wk")
            if wk2==wk and not (k and k.endswith('!')):fails+=1
            if i in (40,41) and shots<2:
                await pg.screenshot(path=f'nwb{shots}.png');shots+=1
        print('weeks',await pg.evaluate("S.wk"),'fails',fails,'must',musts,'sheets seen',sheets,'sec',round(time.time()-t0,1),'errs',errs[:3])
        await pg.evaluate("()=>{UI.sheet={k:'news'};UI.anim=1;renderSheet()}");await pg.wait_for_timeout(300);await pg.screenshot(path='nwb2.png')
        await pg.evaluate("()=>{queue({k:'paper',h:'New metro line for Old Town',sub:'x',eff:'Prices in Old Town jump 9%.',ic:'🚇'})}");await pg.wait_for_timeout(900);await pg.screenshot(path='nwb3.png')
        await b.close()
        from PIL import Image
        W=Image.new('RGB',(4*392,850),'white')
        for i in range(4):W.paste(Image.open(f'nwb{i}.png').resize((390,844)),(i*392,0))
        W.save('nwbm.png')
asyncio.run(main())
