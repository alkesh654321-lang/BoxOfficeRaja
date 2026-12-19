import asyncio,json
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();out=[]
        for vw,vh in [(390,844),(360,640),(412,915)]:
            ctx=await b.new_context(viewport={'width':vw,'height':vh});pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
            await pg.goto('file:///home/claude/car/index.html');await pg.wait_for_timeout(900)
            await pg.evaluate("document.getElementById('toast').style.visibility='hidden'")
            f=f't_{vw}.png';await pg.screenshot(path=f);out.append(f)
            if vw==390:
                await pg.click('[data-a=tgo]');await pg.wait_for_timeout(300);print('hidden',await pg.evaluate("!document.getElementById('title').classList.contains('on')"))
                await pg.evaluate("()=>{S.day=40;S.sold=12;save()}");await pg.reload();await pg.wait_for_timeout(800);await pg.evaluate("document.getElementById('toast').style.visibility='hidden'");await pg.screenshot(path='t_old.png');out.append('t_old.png')
                await pg.click('[data-a=tnew]');await pg.wait_for_timeout(300);print('reset sheet',await pg.evaluate("UI.sheet&&UI.sheet.k"))
            print(vw,errs);await ctx.close()
        await b.close()
        from PIL import Image
        W=Image.new('RGB',(4*420,920),'white')
        for i,f in enumerate(out):W.paste(Image.open(f),(i*420,0))
        W.resize((1260,690)).save('t_all.png')
asyncio.run(main())
