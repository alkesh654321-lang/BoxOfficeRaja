import asyncio,sys
from playwright.async_api import async_playwright
async def main(tag):
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2);pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        await pg.evaluate("""()=>{localStorage.clear();fresh();S.cash=40;S.fame=45;S.yr=2001;S.office=1;S.lvl=3;
          const mk=(g,t)=>{const p=Object.assign(newP(),{title:pick(TW[g]),gen:g,top:t,tier:1});p.alloc=gG(g).mix.map(x=>x*100);ROLES.forEach(r=>p.cast[r]=eligible(r,'bw').find(t=>!isBusy(t)&&canHire(t)).id);startFilm(p)};
          mk('rom','col');for(let i=0;i<40;i++){UI.sheet=null;UI.queue=[];tick()}mk('act','cop');for(let i=0;i<5;i++){UI.sheet=null;UI.queue=[];tick()}UI.sheet=null;UI.queue=[];$('sheet').innerHTML='';setSpd(0);render()}""")
        await pg.screenshot(path=f'{tag}_1.png')
        await pg.evaluate("()=>window.scrollTo(0,700)");await pg.wait_for_timeout(100);await pg.screenshot(path=f'{tag}_2.png')
        await pg.evaluate("()=>{scrollTo(0,0);UI.tab='films';render()}");await pg.screenshot(path=f'{tag}_3.png')
        await pg.evaluate("()=>{UI.sheet={k:'new',st:0,p:Object.assign(newP(),{title:'Ishq Express',gen:'rom',top:'col'})};renderSheet()}");await pg.wait_for_timeout(500);await pg.screenshot(path=f'{tag}_4.png')
        await pg.evaluate("()=>{UI.sheet={k:'final',id:S.films[0].id};UI.animFor=null;renderSheet()}");await pg.wait_for_timeout(1800);await pg.screenshot(path=f'{tag}_5.png')
        await pg.evaluate("()=>{UI.sheet=null;$('sheet').innerHTML='';UI.tab='stars';render()}");await pg.screenshot(path=f'{tag}_6.png')
        print(errs);await b.close()
    from PIL import Image
    W=Image.new('RGB',(400*6,844),'white')
    for i in range(6):W.paste(Image.open(f'{tag}_{i+1}.png').resize((390,844)),(i*400,0))
    W.save(f'{tag}.png')
asyncio.run(main(sys.argv[1]))
