import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        await pg.evaluate("""()=>{localStorage.clear();fresh();S.yr=2017;S.cash=5000;S.lvl=4;S.office=2;S.fame=60;S.emp={tv:1,ott:1,park:1,school:2};
          ['pun','jai','pat','ahm'].forEach(c=>cine().br.push({id:'x'+c,c,sc:8,pol:1,ren:S.yr,yr:S.yr,paid:buildCost(gCity(c),8)}));openBranch('mum',12);
          for(let i=0;i<10;i++){UI.sheet=null;UI.queue=[];bizTick();S.wk++}UI.tab='emp';render()}""")
        await pg.wait_for_timeout(300);await pg.screenshot(path='b1_emp.png')
        await pg.click('[data-a=cbr]');await pg.wait_for_timeout(450);await pg.screenshot(path='b2_cbr.png')
        await pg.evaluate("()=>{UI.sheet={k:'bdet',id:'xpun'};renderSheet()}");await pg.wait_for_timeout(450);await pg.screenshot(path='b3_bdet.png')
        await pg.evaluate("()=>{const t=S.tal.find(t=>t.role==='hero'&&t.ind==='bw');UI.sheet={k:'prof',id:t.id};renderSheet()}");await pg.wait_for_timeout(450)
        el=await pg.query_selector('text=Train at your film school');await el.scroll_into_view_if_needed();await pg.screenshot(path='b4_train.png')
        await pg.evaluate("()=>{const p=Object.assign(newP(),{title:'X',gen:'rom',top:'col',tier:1});ROLES.forEach(r=>p.cast[r]=eligible(r,'bw').find(t=>!isBusy(t)&&canHire(t)).id);UI.sheet={k:'new',st:2,p};renderSheet()}")
        await pg.wait_for_timeout(450);el=await pg.query_selector('text=Only on Raja Play');await el.scroll_into_view_if_needed();await pg.screenshot(path='b5_wiz.png')
        # exclusive app release
        r=await pg.evaluate("""()=>{const p=UI.sheet.p;p.excl='app';startFilm(p);UI.sheet=null;let n=0;while(n<30){n++;tick();if(UI.sheet&&UI.sheet.k==='rel')break;if(UI.sheet){UI.sheet=null;$('sheet').innerHTML='';nextSheet()}}const f=S.films[0];UI.animFor=null;renderSheet();return [f&&f.excl,f&&f.exSubs,f&&VERD[f.v],appx().subs]}""")
        await pg.wait_for_timeout(1500);await pg.screenshot(path='b6_rel.png');print(r)
        print(errs);await b.close()
asyncio.run(main())
