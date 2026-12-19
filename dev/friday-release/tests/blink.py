import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2);pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{localStorage.clear();fresh();render()}")
        await pg.click('[data-a=new]');await pg.wait_for_timeout(400)
        r=await pg.evaluate("""()=>{window.SH=document.querySelector('.shb');window.SC=document.querySelector('.sc')||document.querySelector('.hero');window.ST=document.querySelector('svg');return 1}""")
        await pg.click('[data-a=w][data-k=gen][data-v=rom]');await pg.click('[data-a=w][data-k=top][data-v=col]');await pg.wait_for_timeout(100)
        same=await pg.evaluate("()=>[document.querySelector('.shb')===SH, document.querySelector('.sh').className]")
        print('sheet kept after chip taps:',same)
        await pg.click('[data-a=dice]');await pg.click('[data-a=wnext]');await pg.wait_for_timeout(100)
        same2=await pg.evaluate("()=>document.querySelector('.shb')===SH");print('sheet kept after next step:',same2)
        await pg.evaluate("()=>{closeSheet()}")
        r=await pg.evaluate("""()=>{const svg=document.querySelector('main svg');let muts=0;const mo=new MutationObserver(m=>muts+=m.length);mo.observe(document.getElementById('app'),{childList:true,subtree:true});tick();tick();mo.disconnect();return [document.querySelector('main svg')===svg,muts]}""")
        print('studio picture kept across weeks:',r[0],'dom changes for 2 weeks:',r[1])
        print(errs);await b.close()
asyncio.run(main())
