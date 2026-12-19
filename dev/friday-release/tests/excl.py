import asyncio,re
from playwright.async_api import async_playwright
src=open('sim.py').read();BOT=re.search(r"BOT=r'''(.*?)'''",src,re.S).group(1)
T=r'''()=>{UI.queue=[];UI.sheet=null;const p=newP();Object.assign(p,{title:'ExclTest',ind:'bw',gen:S.un.gen[0],top:S.un.top[0],tier:1,tone:'mass',cert:'UA',ing:[]});p.alloc=gG(p.gen).mix.map(m=>Math.round(m*100));
 p.cast={};for(const r of ROLES){const L=eligible(r,'bw').filter(q=>!isBusy(q)&&canHire(q));p.cast[r]=L[L.length-1].id}p.excl='cin';S.cash+=1e5;startFilm(p);
 let f=null,n=0,log=[];while(n<200){n++;const c0=S.cash;tick();UI.sheet=null;UI.queue=[];f=S.films.find(x=>x.title==='ExclTest');if(f&&f.wi&&log.length<6)log.push([f.wi,f.weeks[f.wi-1],S.cash-c0]);if(f&&f.final)break}
 return {excl:f.excl,dist:f.dist,gross:f.gross,rev:f.rev,tax:f.tax,v:f.v,log,id:f.id,scr:chainScreens()}}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        await pg.evaluate(BOT,[7,12,.8]);r=await pg.evaluate(T);print(r)
        await pg.evaluate("id=>{UI.sheet={k:'film',id};renderSheet()}",r['id']);await pg.wait_for_timeout(500);await pg.screenshot(path='excl.png',full_page=True)
        await b.close()
asyncio.run(main())
