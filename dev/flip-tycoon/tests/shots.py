import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{UI.sheet=null;renderSheet();S.lv=4;S.cash=2e6;S.flips=10;refill();const a=genHouse('lake',{auction:1,wreck:1});S.market.unshift(a);openSheet({k:'auc',id:a.id})}")
        await pg.click('[data-a=bid]');await pg.wait_for_timeout(100);await pg.click('[data-a=bid]');await pg.wait_for_timeout(100);await pg.screenshot(path='s1.png')
        for i in range(30):
            if await pg.evaluate("UI.sheet&&UI.sheet.st&&UI.sheet.st.done"):break
            await pg.click('[data-a=bid]');await pg.wait_for_timeout(50)
        print('auction won',await pg.evaluate("S.stat.auctions"))
        await pg.evaluate("()=>{UI.sheet=null;renderSheet();const h=genHouse('ocean',{wreck:1});S.market.push(h);buy(h,h.ask,0);UI.sheet={k:'plan',id:h.id};renderSheet()}")
        await pg.wait_for_timeout(300);await pg.screenshot(path='s2.png')
        await pg.evaluate("()=>{UI.sheet=null;renderSheet();S.owned.forEach((h,i)=>{if(i==0){h.plan={kitchen:1,roof:0};startReno(h)}});UI.tab='mine';render()}");await pg.wait_for_timeout(200);await pg.screenshot(path='s3.png')
        await pg.evaluate("()=>{UI.tab='co';render()}");await pg.wait_for_timeout(200);await pg.screenshot(path='s4.png')
        await pg.evaluate("()=>{UI.tab='market';UI.nb='ocean';render()}");await pg.wait_for_timeout(200);await pg.screenshot(path='s5.png')
        # luxury reveal on ocean
        await pg.evaluate("()=>{const h=S.owned.find(x=>x.nb==='ocean');h.before={c:{...h.c},q:{...h.q}};COMP.forEach(c=>{h.c[c.k]=100;h.q[c.k]=NOLUX.includes(c.k)?1:2});h.iss.forEach(i=>i.fixed=1);h.state='own';h.reveal=1;UI.sheet={k:'reveal',id:h.id};renderSheet()}")
        await pg.wait_for_timeout(1800);await pg.screenshot(path='s6.png')
        print('errs',errs);await b.close()
        from PIL import Image
        W=Image.new('RGB',(6*400,844),'white')
        for i in range(6):W.paste(Image.open(f's{i+1}.png').resize((390,844)),(i*400,0))
        W.resize((1800,633)).save('s_all.png')
asyncio.run(main())
