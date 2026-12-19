import asyncio,re
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append('console:'+m.text) if m.type=='error' else None)
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        r=await pg.evaluate("""()=>{UI.queue=[];closeSheet();const p=newP();Object.assign(p,{title:'Test Clash',ind:'bw',gen:S.un.gen[0],top:S.un.top[0],tier:0,tone:'bal',cert:'UA',ing:[]});p.alloc=gG(p.gen).mix.map(m=>Math.round(m*100));
          p.cast={};for(const r of ROLES){const L=eligible(r,'bw').filter(q=>canHire(q));p.cast[r]=L[L.length-1].id}S.cash+=1e4;startFilm(p);const pr=S.prods[S.prods.length-1];pr.done=pr.wks-1;
          cal().push({n:S.rivals[0].n,t:'Mega Test',wk:aw()+1,pow:3,fest:false,r:3});UI.queue=[];UI.sheet=null;tick();const out={sheet:UI.sheet&&UI.sheet.k,q:UI.queue.map(x=>x.k),prods:S.prods.map(x=>[x.title,x.id,x.waiting,x.clashAsk])};
          while(UI.sheet&&UI.sheet.k!=='clash')closeSheet();out.now=UI.sheet&&UI.sheet.k;out.sid=UI.sheet&&UI.sheet.id;return out}""")
        print(r)
        await pg.evaluate("()=>{clashDo(UI.sheet,1)}")
        print(await pg.evaluate("()=>({films:S.films.map(f=>[f.title,f.clash,f.clashWon]),prods:S.prods.length})"))
        print(errs);await b.close()
asyncio.run(main())
