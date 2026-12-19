import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context();pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1');addEventListener('load',()=>setTimeout(()=>{const t=document.getElementById('title');t&&t.remove()},50))")
        await pg.goto('file:///home/claude/film/backups/v2.0.html');await pg.wait_for_timeout(300)
        await pg.evaluate("""()=>{localStorage.clear();fresh();const p=Object.assign(newP(),{title:'Old',gen:'rom',top:'col'});['hero','heroine','dir','music'].forEach(r=>p.cast[r]=eligible(r,'bw').find(t=>canHire(t)).id);startFilm(p);for(let i=0;i<4;i++){UI.sheet=null;tick()}save()}""")
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(500)
        r=await pg.evaluate("""()=>{let n=0;while(n<60){n++;if(UI.sheet){UI.sheet=null;$('sheet').innerHTML='';nextSheet();continue}tick()}UI.tab='stars';render();UI.tab='studio';render();return [S.films.length,S.lvl,S.tal.filter(t=>t.role==='writer').length,S.films[0]&&VERD[S.films[0].v]]}""")
        print(r,errs);await b.close()
asyncio.run(main())
