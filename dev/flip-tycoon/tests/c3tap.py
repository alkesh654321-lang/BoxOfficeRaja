import asyncio,re
from playwright.async_api import async_playwright
src=open('bot.py').read();JS=re.search(r'JS="""(.*?)"""',src,re.S).group(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]);ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=1);pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(800)
        await pg.evaluate(JS,150)
        await pg.evaluate("()=>{UI.sheet=null;renderSheet();QUEUE=[];UI.tab='city';render()}")
        await pg.wait_for_function("document.querySelector('.c3cv')&&!document.querySelector('.c3load')",timeout=120000)
        await pg.evaluate("()=>document.getElementById('c3d').scrollIntoView({block:'center'})");await pg.wait_for_timeout(300)
        xy=await pg.evaluate("""()=>{const pin=C3.root.children.find(o=>o.geometry&&o.geometry.type==='OctahedronGeometry');if(!pin)return null;C3.tgt=[pin.position.x,0,pin.position.z];C3.dist=12;c3draw();
          const v=pin.position.clone().project(C3.cam),r=C3.cv.getBoundingClientRect();return [r.left+(v.x+1)/2*r.width,r.top+(1-v.y)/2*r.height,pin.userData.ref.t,pin.userData.ref.id]}""")
        print('pin',xy)
        if xy:
            await pg.mouse.click(xy[0],xy[1]);await pg.wait_for_timeout(500)
            print('sheet',await pg.evaluate("()=>UI.sheet"))
        print('errs',errs);await b.close()
asyncio.run(main())
