import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]);pg=await b.new_page(viewport={'width':390,'height':844})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:300]))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(800)
        await pg.evaluate("()=>{UI.sheet=null;renderSheet();QUEUE=[];UI.tab='city';render()}")
        await pg.wait_for_function("document.querySelector('.c3cv')&&!document.querySelector('.c3load')",timeout=120000)
        out=[]
        for wk in range(1,9):
            out.append(await pg.evaluate(f"()=>{{S.wk={wk};CLK.on=0;return [S.wk,c3phase().toFixed(2),c3night().toFixed(2)]}}"))
        print(out)
        print(await pg.evaluate("()=>{S.wk=2;CLK.on=1;CLK.acc=10000;return [c3phase().toFixed(2),c3night()]}"))
        await pg.wait_for_timeout(1000);print('live nn',await pg.evaluate("()=>C3.nn"),'ver',await pg.evaluate("()=>GAME_VER"),'errs',errs);await b.close()
asyncio.run(main())
