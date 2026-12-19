import asyncio,sys
from playwright.async_api import async_playwright
F=sys.argv[1] if len(sys.argv)>1 else '/home/claude/car/orig.html';P=sys.argv[2] if len(sys.argv)>2 else 'c'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=1)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file://'+F);await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(700)
        await pg.screenshot(path=f'{P}0.png')
        acts=await pg.evaluate("()=>[...document.querySelectorAll('[data-a]')].map(e=>e.dataset.a+':'+(e.textContent||'').trim().slice(0,22))")
        print(acts[:40])
        tabs=await pg.evaluate("()=>[...document.querySelectorAll('[data-a=tab]')].map(e=>e.dataset.v||e.textContent.trim())");print('tabs',tabs)
        for i,t in enumerate(tabs):
            await pg.evaluate("()=>{UI.sheet=null}")
            await pg.click(f'[data-a=tab] >> nth={i}');await pg.wait_for_timeout(300);await pg.screenshot(path=f'{P}{i+1}.png')
        print('errs',errs);await b.close()
        from PIL import Image
        n=len(tabs)+1;W=Image.new('RGB',(400*n,844),'white')
        for i in range(n):W.paste(Image.open(f'{P}{i}.png'),(i*400,0))
        W.resize((W.width//2,422)).save(f'{P}all.png')
asyncio.run(main())
