import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        r=await pg.evaluate("""()=>{localStorage.clear();fresh();S.yr=2012;S.cash=5e4;S.fame=90;S.office=3;S.un.ind.push('hw');seedTalent('hw');S.un.dept.push('dub');S.un.gen.push('sci');S.un.top.push('space');
          const mk=(ind,gen,top,terr)=>{const p=Object.assign(newP(),{title:ind+' film',ind,gen,top,tier:3,alloc:gG(gen).mix.map(x=>x*100),terr});['hero','heroine','dir','music'].forEach(r=>p.cast[r]=eligible(r,ind).find(t=>canHire(t)&&!t.busy).id);startFilm(p);return p};
          mk('hw','sci','space',['eu','cn','jk','la','in','me']);mk('bw','fam','wed',['di','na','eu']);
          UI.sheet={k:'new',st:2,p:Object.assign(newP(),{title:'T',ind:'hw',gen:'sci',top:'space',tier:3,terr:['cn','in']})};
          ['hero','heroine','dir','music'].forEach(r=>UI.sheet.p.cast[r]=eligible(r,'hw')[3].id);renderSheet();return 1}""")
        b2=await pg.query_selector('text=Worldwide release');await b2.scroll_into_view_if_needed();await pg.screenshot(path='ww_wiz.png')
        out=await pg.evaluate("""()=>{UI.sheet=null;UI.queue=[];let n=0,fin=[];while(n<80){n++;tick();while(UI.sheet){if(UI.sheet.k==='final')fin.push(UI.sheet.id);if(UI.sheet.k==='ev'){const p=S.prods.find(q=>q.id===UI.sheet.id);if(p)EVTS[UI.sheet.e].o[0][1](p)}UI.sheet=null;nextSheet()}if(fin.length>=2)break}
          return S.films.map(f=>({t:f.title,gross:Math.round(f.gross),open:Math.round(f.open),roi:f.roi.toFixed(2),v:VERD[f.v],terr:f.terr&&f.terr.map(x=>x.id+':'+x.m.toFixed(2)+(x.ban?'B':'')).join(' ')}))}""")
        for o in out: print(o)
        await pg.evaluate("()=>{UI.sheet={k:'film',id:S.films[0].id};renderSheet()}");await pg.wait_for_timeout(500)
        el=await pg.query_selector('text=Where the money came from');await el.scroll_into_view_if_needed();await pg.screenshot(path='ww_final.png')
        print(errs);await b.close()
asyncio.run(main())
