import asyncio,re
from playwright.async_api import async_playwright
JS=re.search(r'JS="""(.*?)"""',open('bot.py').read(),re.S).group(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]);ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2);pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:300]))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(700)
        # early game: is the card there?
        e=await pg.evaluate("()=>{QUEUE=[];UI.sheet=null;renderSheet();UI.tab='city';render();const c=document.querySelector('.sigc');return [!!c,deeds(),S.lv]}");print('fresh game: card shown, deeds, level',e)
        # deeds over a long bot game
        for wk in [300]:
            r=await pg.evaluate(JS,wk);d=await pg.evaluate("()=>[deeds(),S.lv,Math.round(S.cash),Math.round(netWorth())]");print('after',wk,'weeks: deeds,lv,cash,nw',d)
        await pg.evaluate("()=>{QUEUE=[];UI.sheet=null;renderSheet();UI.tab='city';C3.on=false;render();document.querySelector('.sigc').scrollIntoView({block:'center'})}");await pg.wait_for_timeout(300);await pg.screenshot(path='sg1.png')
        await pg.click('.sgt.ready, .sgt');await pg.wait_for_timeout(300);await pg.screenshot(path='sg2.png')
        print('build button',await pg.evaluate("()=>{const b=document.querySelector('[data-a=sigbuild]');return b?[b.innerText,b.disabled]:null}"))
        await pg.evaluate("()=>{S.cash=Math.max(S.cash,5e6);renderSheet()}");await pg.wait_for_timeout(200)
        if await pg.query_selector('[data-a=sigbuild]'):
            await pg.click('[data-a=sigbuild]');await pg.wait_for_timeout(300)
        print('after build tap',await pg.evaluate("()=>[JSON.stringify(S.sig),deeds()]"))
        await pg.evaluate("()=>{UI.sheet=null;renderSheet();UI.tab='mine';render()}");await pg.wait_for_timeout(200)
        print('in Portfolio text?',await pg.evaluate("()=>/pier|Seaside|Signature/i.test(document.getElementById('mn').innerText)"))
        await pg.evaluate("()=>{const k=Object.keys(S.sig||{})[0];if(k){S.sig[k].end=Date.now()-1000;QUEUE=[];sgCheck();QUEUE=[];}UI.tab='mine';render()}")
        print('done: in Portfolio text?',await pg.evaluate("()=>/pier|Seaside|Signature/i.test(document.getElementById('mn').innerText)"))
        await pg.evaluate("()=>{UI.tab='city';C3.on=true;render()}")
        await pg.wait_for_function("document.querySelector('.c3cv')&&!document.querySelector('.c3load')",timeout=120000)
        print('3D has it',await pg.evaluate("()=>c3items().filter(x=>x.t==='sig').map(x=>x.id+':'+x.st)"))
        print('errs',errs);await b.close()
asyncio.run(main())
