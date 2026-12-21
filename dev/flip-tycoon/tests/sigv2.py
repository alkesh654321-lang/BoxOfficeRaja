import asyncio,re
from playwright.async_api import async_playwright
JS=re.search(r'JS="""(.*?)"""',open('bot.py').read(),re.S).group(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2);pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:300]))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(700)
        await pg.evaluate(JS,300)
        await pg.evaluate("()=>{QUEUE=[];UI.sheet=null;renderSheet();S.cash=100000;UI.tab='city';C3.on=false;render();document.querySelector('.sigc').scrollIntoView({block:'center'})}");await pg.wait_for_timeout(300);await pg.screenshot(path='sg1.png')
        print('tiles',await pg.evaluate("()=>[...document.querySelectorAll('.sgt')].map(b=>b.className.split(' ')[1]+':'+b.querySelector('small').innerText)"))
        await pg.click('.sgt');await pg.wait_for_timeout(300);await pg.screenshot(path='sg2.png')
        print('note',await pg.evaluate("()=>[...document.querySelectorAll('#sh .note')].map(n=>n.innerText)"))
        await pg.evaluate("()=>{S.cash=2e7;S.lv=Math.max(S.lv,5);UI.sheet=null;renderSheet();openSheet({k:'sig',sk:'pier'})}");await pg.wait_for_timeout(200);await pg.click('[data-a=sigbuild]');await pg.wait_for_timeout(200)
        await pg.evaluate("()=>{UI.sheet=null;renderSheet();S.sig.pier.start=Date.now()-1800e3;UI.tab='mine';render();document.querySelector('.sigc').scrollIntoView({block:'center'})}");await pg.wait_for_timeout(200);await pg.screenshot(path='sg3.png')
        print('portfolio',await pg.evaluate("()=>document.querySelector('#mn .sigc').innerText.replace(/\\n/g,' | ')"))
        print('hint',await pg.evaluate("()=>{S.sgHint={};const n0=S.news.length;nextWeek();return [Object.keys(S.sgHint),S.news[0].t]}"))
        print('hint again (should be next one or none)',await pg.evaluate("()=>{nextWeek();return Object.keys(S.sgHint)}"))
        await pg.evaluate("()=>{S.owned=[];S.dev=[];UI.tab='mine';render()}");print('empty portfolio still shows sig',await pg.evaluate("()=>!!document.querySelector('#mn .sigc')"))
        print('errs',errs);await b.close()
        from PIL import Image
        W=Image.new('RGB',(3*392,844),'white')
        for i in range(3):W.paste(Image.open(f'sg{i+1}.png').resize((390,844)),(i*392,0))
        W.save('sgm.png')
asyncio.run(main())
