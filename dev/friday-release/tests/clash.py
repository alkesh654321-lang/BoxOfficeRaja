import asyncio,re,json
from playwright.async_api import async_playwright
src=open('sim.py').read();BOT=re.search(r"BOT=r'''(.*?)'''",src,re.S).group(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        await pg.evaluate(BOT,[7,6,.8])
        st=await pg.evaluate("()=>({cal:cal().length,clashFilms:S.films.filter(f=>f.clash).length,won:S.films.filter(f=>f.clashWon).length,lost:S.films.filter(f=>f.clashWon===false).length,films:S.films.length})");print('after 6 yrs',st)
        # force a clash scenario
        await pg.evaluate("""()=>{UI.queue=[];UI.sheet=null;$('sheet').innerHTML='';const p=newP();Object.assign(p,{title:'Test Clash',ind:'bw',gen:S.un.gen[0],top:S.un.top[0],tier:0,tone:'bal',cert:'UA',ing:[]});p.alloc=gG(p.gen).mix.map(m=>Math.round(m*100));
          p.cast={};for(const r of ROLES){const L=eligible(r,'bw').filter(q=>canHire(q));p.cast[r]=L[L.length-1].id}S.cash+=1e4;startFilm(p);const pr=S.prods[S.prods.length-1];pr.done=pr.wks-1;
          cal().push({n:S.rivals[0].n,t:'Mega Test',wk:aw()+1,pow:3,fest:false,r:3});tick()}""")
        print('sheet:',await pg.evaluate("UI.sheet&&UI.sheet.k"))
        await pg.wait_for_timeout(300);await pg.screenshot(path='cl1.png')
        await pg.click('[data-a=clfight]');await pg.wait_for_timeout(300)
        print(await pg.evaluate("()=>{const f=S.films.find(x=>x.title==='Test Clash');return f?{clash:f.clash,won:f.clashWon,open:+f.open.toFixed(2)}:null}"))
        await pg.evaluate("()=>{UI.queue=[];UI.sheet=null;$('sheet').innerHTML='';UI.tab='studio';render()}")
        el=await pg.query_selector('text=Release calendar');
        if el: await el.scroll_into_view_if_needed();await pg.screenshot(path='cl2.png')
        print('errs',errs);await b.close()
    from PIL import Image
    W=Image.new('RGB',(800,844),'white')
    for i in range(2):W.paste(Image.open(f'cl{i+1}.png').resize((390,844)),(i*400,0))
    W.save('clm.png')
asyncio.run(main())
