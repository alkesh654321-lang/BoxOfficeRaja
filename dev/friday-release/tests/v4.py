import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        await pg.evaluate("""()=>{localStorage.clear();fresh();S.yr=2018;S.cash=800;S.fame=70;S.office=2;
          const mk=(dto,gen,top)=>{const p=Object.assign(newP(),{title:dto?'Stream Film':'Cinema Film',gen,top,tier:2,dto});p.alloc=gG(gen).mix.map(x=>x*100);for(const r of ROLES){p.cast[r]=eligible(r,'bw').filter(t=>!isBusy(t)&&canHire(t))[0].id}startFilm(p)};mk(0,'rom','col');mk(1,'com','wed');
          window.SH={};let n=0;while(n<60){n++;tick();let m=0;while((UI.sheet||UI.queue.length)&&m<10){m++;if(!UI.sheet)nextSheet();const s=UI.sheet;if(!window.SH[s.k])window.SH[s.k]=JSON.parse(JSON.stringify(s));if(s.k==='ott'){window.OTT=s;break}UI.sheet=null}if(window.OTT)break}}""")
        await pg.evaluate("()=>{UI.sheet=JSON.parse(JSON.stringify(SH.rel));UI.animFor=null;renderSheet()}");await pg.wait_for_timeout(4500)
        el=await pg.query_selector('text=A distributor makes an offer')
        if el: await el.scroll_into_view_if_needed()
        await pg.screenshot(path='v4_rel.png')
        await pg.evaluate("()=>{UI.sheet=OTT;renderSheet()}");await pg.wait_for_timeout(400);await pg.screenshot(path='v4_ott.png')
        await pg.click('[data-a=ottmore]');await pg.wait_for_timeout(300);await pg.screenshot(path='v4_ott2.png')
        await pg.click('[data-a=ottok]');await pg.wait_for_timeout(300)
        await pg.evaluate("()=>{UI.sheet=null;$('sheet').innerHTML='';S.emp={school:1,cin:2};S.empPaid=50;S.worth=[{y:2015,v:300},{y:2016,v:420},{y:2017,v:610}];UI.tab='emp';render()}");await pg.wait_for_timeout(300);await pg.screenshot(path='v4_emp.png')
        r=await pg.evaluate("()=>S.films.map(f=>({t:f.title,dto:f.dto,v:VERD[f.v],ott:f.ott&&Math.round(f.ott),by:f.ottBy,dtoPay:f.dtoPay&&Math.round(f.dtoPay),cost:Math.round(f.cost)}))")
        print(r,errs);await b.close()
asyncio.run(main())
