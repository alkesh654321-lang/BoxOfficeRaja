import asyncio,sys
from playwright.async_api import async_playwright
F=sys.argv[1] if len(sys.argv)>1 else '/home/claude/bank/orig.html';P=sys.argv[2] if len(sys.argv)>2 else 't'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=1)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file://'+F);await pg.wait_for_timeout(600)
        tabs=await pg.evaluate("()=>[...document.querySelectorAll('[data-a=tab]')].map(e=>e.dataset.v||e.textContent.trim())")
        print(tabs)
        for i,t in enumerate(tabs):
            await pg.click(f'[data-a=tab] >> nth={i}');await pg.wait_for_timeout(300)
            h=await pg.evaluate("document.documentElement.scrollHeight");print(t,h)
            await pg.screenshot(path=f'{P}{i}.png',full_page=True)
        print('errs',errs);await b.close()
    from PIL import Image
    ims=[Image.open(f'{P}{i}.png') for i in range(len(tabs))];H=min(max(i.height for i in ims),4200)
    W=Image.new('RGB',(400*len(ims),H),'white')
    for i,im in enumerate(ims):W.paste(im.crop((0,0,390,min(H,im.height))),(i*400,0))
    W=W.resize((W.width//2,H//2));W.save(f'{P}all.png')
asyncio.run(main())
