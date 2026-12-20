import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(500)
        await pg.evaluate("()=>{UI.sheet=null;renderSheet();S.lv=3;for(let i=0;i<120;i++){nextWeek()};QUEUE=[];UI.tab='city';render();scrollTo(0,0)}")
        await pg.evaluate("[...document.querySelectorAll('.card')].find(c=>c.textContent.includes('Rich List')).scrollIntoView()");await pg.wait_for_timeout(200);await pg.screenshot(path='a1.png')
        await pg.evaluate("()=>{openSheet({k:'rival',id:S.rv[3].id})}");await pg.wait_for_timeout(200);await pg.screenshot(path='a2.png')
        await pg.evaluate("document.querySelector('.sheet').scrollTop=600");await pg.wait_for_timeout(200);await pg.screenshot(path='a3.png')
        await pg.evaluate("()=>{UI.sheet=null;renderSheet();UI.tab='jr';render();scrollTo(0,0);[...document.querySelectorAll('.card')].find(c=>c.textContent.includes('News')).scrollIntoView()}");await pg.wait_for_timeout(200);await pg.screenshot(path='a4.png')
        print('errs',errs);await b.close()
        from PIL import Image
        W=Image.new('RGB',(4*392,850),'white')
        for i in range(4):W.paste(Image.open(f'a{i+1}.png').resize((390,844)),(i*392,0))
        W.save('am.png')
asyncio.run(main())
