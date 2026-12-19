import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        r=await pg.evaluate("""()=>{localStorage.clear();fresh();S.cash=50;const ids=[];for(let i=0;i<5;i++)ids.push(launchNew('hero','bw').id);
          UI.tab='stars';render();const inStars=ids.filter(id=>document.body.innerHTML.includes(gTal(id).n)).length;
          UI.sheet={k:'new',st:1,p:Object.assign(newP(),{title:'X',gen:'rom',top:'col'})};renderSheet();
          const inWiz=ids.filter(id=>$('sheet').innerHTML.includes(gTal(id).n)).length;return [inStars,inWiz]}""")
        print(r,errs);await b.close()
asyncio.run(main())
