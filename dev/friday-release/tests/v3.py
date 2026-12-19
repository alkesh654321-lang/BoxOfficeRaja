import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        # play a full year via bot, catching sheet types
        r=await pg.evaluate("""()=>{localStorage.clear();fresh();S.cash=30;S.fame=40;const seen={};
          const mk=()=>{const p=Object.assign(newP(),{title:'Film'+S.films.length,gen:pick(S.un.gen),top:pick(S.un.top),tier:1});p.alloc=gG(p.gen).mix.map(x=>x*100);for(const r of ROLES){const L=eligible(r,'bw').filter(t=>!isBusy(t)&&canHire(t));p.cast[r]=L[0].id}if(S.films.length>1){const f=S.films[0];p.cast.hero=f.cast.hero;p.cast.heroine=f.cast.heroine;if(isBusy(gTal(p.cast.hero)))return}startFilm(p)};
          for(let i=0;i<300;i++){if(S.prods.length<1)mk();tick();let n=0;while((UI.sheet||UI.queue.length)&&n<20){n++;if(!UI.sheet)nextSheet();const s=UI.sheet;seen[s.k]=(seen[s.k]||0)+1;if(s.k==='awards'&&!window.AW)window.AW=s;if(s.k==='ind'&&!window.IND)window.IND={...s};UI.sheet=null}}
          return {seen,yr:S.yr,pairs:S.pairs,feuds:(S.feuds||[]).length,awards:S.awards}}""")
        print(r)
        await pg.evaluate("()=>{UI.sheet=window.AW;UI.animFor=null;renderSheet()}");await pg.wait_for_timeout(5000);await pg.screenshot(path='v3_aw.png')
        await pg.evaluate("()=>{const t=S.tal.filter(t=>t.hist&&t.hist.length).sort((a,b)=>b.hist.length-a.hist.length)[0];UI.sheet={k:'prof',id:t.id};renderSheet()}");await pg.wait_for_timeout(300);await pg.screenshot(path='v3_prof.png')
        await pg.evaluate("()=>{UI.sheet={k:'ind',e:2};renderSheet()}");await pg.wait_for_timeout(500);await pg.screenshot(path="v3_ind.png")
        await pg.evaluate("()=>{const t=S.tal.find(t=>t.role==='hero');t.own=1;UI.sheet={k:'poach',id:t.id,rv:'Sitara Films'};renderSheet()}");await pg.wait_for_timeout(500);await pg.screenshot(path="v3_poach.png")
        await pg.evaluate("()=>{S.prods=[];const p=Object.assign(newP(),{title:'X',gen:'rom',top:'col',tier:0});const f=S.films[0];ROLES.forEach(r=>p.cast[r]=f.cast[r]);UI.sheet={k:'new',st:1,p};S.tal.forEach(t=>t.busy=0);renderSheet()}");await pg.wait_for_timeout(500);await pg.screenshot(path="v3_cast.png")
        print(errs);await b.close()
asyncio.run(main())
