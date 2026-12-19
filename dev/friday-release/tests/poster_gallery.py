import asyncio,sys
from playwright.async_api import async_playwright
G=sys.argv[1].split(',')
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(600)
        await pg.evaluate("""(G)=>{document.getElementById('title').remove();const d=document.createElement('div');d.id='gal';d.style.cssText='position:fixed;inset:0;z-index:2147483600;background:#160E2C;padding:12px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;align-content:start';
         const T=['Khoon Ka Badla','Andheri Raat','Padhega India','Ek Aur Sapna','Dil Ki Baat','Raja Rani'];const h=S.tal.filter(t=>t.role=='hero')[0],hr=S.tal.filter(t=>t.role=='heroine')[0];
         d.innerHTML=G.map((g,i)=>poster({id:'x'+i,title:T[i%T.length],gen:g,ind:'bw',cast:{hero:h.id,heroine:hr.id}})).join('');document.body.appendChild(d)}""",G)
        await pg.wait_for_timeout(400);await pg.screenshot(path='/tmp/gal.png');print('errs',errs);await b.close()
asyncio.run(main())
