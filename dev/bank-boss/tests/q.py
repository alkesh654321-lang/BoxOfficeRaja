import asyncio,sys
from playwright.async_api import async_playwright
F=sys.argv[1] if len(sys.argv)>1 else '/home/claude/bank/orig.html';P=sys.argv[2] if len(sys.argv)>2 else 'q'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=1)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file://'+F);await pg.wait_for_timeout(600)
        for k in range(3):
            await pg.click('[data-a=next]');await pg.wait_for_timeout(700)
            await pg.screenshot(path=f'{P}{k}.png')
            print(k,await pg.evaluate("()=>{const s=document.querySelector('.sheet,.modal,[class*=sheet]');return s?s.className+' | '+s.innerText.slice(0,500).replace(/\\n/g,' / '):'no sheet'}"))
            for c in range(4):
                btn=await pg.query_selector('[data-a=close],[data-a=goplay]')
                if not btn: break
                try: await btn.click(timeout=2000);await pg.wait_for_timeout(300)
                except Exception as e: break
        print('errs',errs);await b.close()
    from PIL import Image
    W=Image.new('RGB',(1200,844),'white')
    for i in range(3):W.paste(Image.open(f'{P}{i}.png').resize((390,844)),(i*400,0))
    W.save(f'{P}all.png')
asyncio.run(main())
