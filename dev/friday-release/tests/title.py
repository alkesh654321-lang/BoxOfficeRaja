import asyncio,json
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();out=[]
        for vw,vh,old in [(390,844,0),(390,844,1),(360,640,1),(412,915,1)]:
            ctx=await b.new_context(viewport={'width':vw,'height':vh});pg=await ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
            await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(500)
            if old:
                await pg.evaluate("()=>{S.name='Rangmanch Films';S.films.push({id:'x',title:'Dil Se Dabangg',weeks:[1],v:4,gross:10,gen:'act'});S.yr=2004;S.lvl=3;save()}");await pg.reload();await pg.wait_for_timeout(700)
            f=f'/tmp/ft{len(out)}.png';await pg.screenshot(path=f);out.append(f)
            await pg.click('[data-a=tgo]');await pg.wait_for_timeout(600);gone=await pg.evaluate("!document.getElementById('title')")
            print(vw,vh,'old' if old else 'new','gone',gone,errs);await ctx.close()
        await b.close()
        from PIL import Image
        W=Image.new('RGB',(4*420,920),'white')
        for i,f in enumerate(out):W.paste(Image.open(f),(i*420,0))
        W.resize((1260,690)).save('/tmp/ft_all.png')
asyncio.run(main())
