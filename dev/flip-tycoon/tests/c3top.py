import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]);ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2);pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(800)
        await pg.evaluate("()=>{UI.sheet=null;renderSheet();QUEUE=[];S.lv=5;UI.tab='city';render()}")
        await pg.wait_for_function("document.querySelector('.c3cv')&&!document.querySelector('.c3load')",timeout=120000)
        await pg.evaluate("()=>document.getElementById('c3d').scrollIntoView({block:'center'})")
        await pg.evaluate("()=>{C3.forceN=0;C3.pol=.05;C3.dist=14;C3.tgt=[7,0,7];c3light();c3draw()}");await pg.wait_for_timeout(400);await pg.screenshot(path='t_top.png')
        await pg.evaluate("()=>{C3.forceN=1;C3.pol=.95;C3.dist=16;C3.tgt=[11,0,11];c3light();c3draw()}");await pg.wait_for_timeout(400);await pg.screenshot(path='t_night.png')
        print(errs);await b.close()
asyncio.run(main())
