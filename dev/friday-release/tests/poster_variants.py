import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2);errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(600)
        await pg.evaluate("""()=>{document.getElementById('title').remove();const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:2147483600;background:#160E2C;padding:12px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;align-content:start';
         const h=S.tal.filter(t=>t.role=='hero')[0],hr=S.tal.filter(t=>t.role=='heroine')[0];const L=[['sup','Toofan Man'],['act','Agneepath Express'],['act','Sher Dil'],['rom','Barsaat Ki Raat'],['rom','Tere Bina'],['com','Shaadi No. 1'],['com','Dulha Fasaa'],['kid','Patang'],['ani','Bagha Bhai']];
         d.innerHTML=L.map((x,i)=>poster({id:'v'+(i*7+3),title:x[1],gen:x[0],ind:'bw',cast:{hero:h.id,heroine:hr.id}})).join('');document.body.appendChild(d)}""")
        await pg.wait_for_timeout(400);await pg.screenshot(path='/tmp/pvar.png',clip={'x':0,'y':0,'width':390,'height':580});print('errs',errs);await b.close()
asyncio.run(main())
