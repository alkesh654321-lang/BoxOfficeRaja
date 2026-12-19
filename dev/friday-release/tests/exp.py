import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        r=await pg.evaluate("""()=>{localStorage.clear();fresh();S.cash=50;S.fame=30;window.SEEN={};let hero=null;
          const mk=()=>{const p=Object.assign(newP(),{title:'F'+S.films.length,gen:'act',top:pick(['cop','gang','twin']),tier:1});p.alloc=gG('act').mix.map(x=>x*100);for(const r of ROLES){const L=eligible(r,'bw').filter(t=>!isBusy(t)&&canHire(t));p.cast[r]=L[L.length-1].id}if(hero&&!isBusy(gTal(hero)))p.cast.hero=hero;hero=p.cast.hero;startFilm(p)};
          for(let i=0;i<52*8;i++){if(!S.prods.length)mk();tick();let n=0;while((UI.sheet||UI.queue.length)&&n<15){n++;if(!UI.sheet)nextSheet();const s=UI.sheet;if(!SEEN[s.k])SEEN[s.k]=JSON.parse(JSON.stringify(s));if(s.k==='ask')askAct(s,true);UI.sheet=null}}
          const t=gTal(hero);return {films:S.films.length,hero:[t.n,t.sk,t.pot,t.films,JSON.stringify(t.gx),t.ms,t.skH&&t.skH.length],duos:S.duos&&Object.values(S.duos).filter(d=>d.hits>=2).length,seen:Object.keys(SEEN),grow:S.films.slice(-1)[0].grow}}""")
        print(r)
        await pg.evaluate("()=>{const f=S.films.filter(f=>f.grow&&f.grow.length).slice(-1)[0];UI.sheet={k:'film',id:f.id};renderSheet()}");await pg.wait_for_timeout(400)
        el=await pg.query_selector('text=Skills improved');await el.scroll_into_view_if_needed();await pg.screenshot(path='e1.png')
        await pg.evaluate("()=>{const t=gTal(S.films.slice(-1)[0].cast.hero);UI.sheet={k:'prof',id:t.id};renderSheet()}");await pg.wait_for_timeout(400)
        el=await pg.query_selector('text=Experience');await el.scroll_into_view_if_needed();await pg.screenshot(path='e2.png')
        await pg.evaluate("()=>{UI.sheet=SEEN.ask?Object.assign(SEEN.ask,{res:null}):{k:'ask',id:S.films[0].cast.hero,ty:'passion'};renderSheet()}");await pg.wait_for_timeout(400);await pg.screenshot(path='e3.png')
        await pg.evaluate("()=>{const p=Object.assign(newP(),{title:'X',gen:'rom',top:'col',tier:1});const f=S.films.slice(-1)[0];ROLES.forEach(r=>p.cast[r]=f.cast[r]);S.tal.forEach(t=>t.busy=0);UI.sheet={k:'new',st:2,p};renderSheet()}");await pg.wait_for_timeout(400);await pg.screenshot(path='e4.png')
        print(errs);await b.close()
asyncio.run(main())
