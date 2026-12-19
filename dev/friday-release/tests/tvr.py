import asyncio,re
from playwright.async_api import async_playwright
src=open('sim.py').read();BOT=re.search(r"BOT=r'''(.*?)'''",src,re.S).group(1)
MK=r'''(mode)=>{UI.queue=[];UI.sheet=null;if(!empL('tv'))buyEmp('tv');const p=newP();Object.assign(p,{title:'Test'+mode,ind:'bw',gen:S.un.gen[0],top:S.un.top[0],tier:1,tone:'mass',cert:'UA',ing:[]});p.alloc=gG(p.gen).mix.map(m=>Math.round(m*100));
 p.cast={};for(const r of ROLES){const L=eligible(r,'bw').filter(q=>!isBusy(q)&&canHire(q));p.cast[r]=L[0].id}S.cash+=1e5;startFilm(p);let n=0,f,log=[];
 while(n<120){n++;tick();f=S.films.find(x=>x.title==='Test'+mode);
  while(UI.sheet||UI.queue.length){if(!UI.sheet)nextSheet();const s=UI.sheet;if(s.k==='tvr'&&f&&s.id===f.id){const c=S.cash;log.push([s.late?'late':'release',f.satOff.toFixed(2)]);if(mode==='keep')tvrKeep(s);else if(mode==='wait'&&!s.late)tvrWait(s);else tvrSell(s);log.push(['cash+',(S.cash-c).toFixed(2)])}closeSheet()}
  if(f&&f.final)break}
 return {log,txt:tvrTxt(f),free:tvFree(f),fresh:tvFresh(f),v:f.v,tax:f.tax.toFixed(2),id:f.id}}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        await pg.evaluate(BOT,[7,10,.8])
        for m in ['sell','keep','wait']:print(m,await pg.evaluate(MK,m))
        await pg.evaluate("()=>{const f=S.films.filter(x=>x.final).slice(-1)[0];f.satOff=3.2;f.sat0=3.2;f.satBy='Filmi Max';f.final=0;UI.sheet={k:'tvr',id:f.id};renderSheet()}");await pg.wait_for_timeout(400);await pg.screenshot(path='tvr1.png')
        await pg.evaluate("()=>{const f=S.films.filter(x=>x.satSold).slice(-1)[0];UI.sheet={k:'film',id:f.id};renderSheet()}");await pg.wait_for_timeout(400)
        el=await pg.query_selector('text=TV rights');await el.scroll_into_view_if_needed();await pg.screenshot(path='tvr2.png')
        print('errs',errs);await b.close()
    from PIL import Image
    W=Image.new('RGB',(800,844),'white')
    for i in range(2):W.paste(Image.open(f'tvr{i+1}.png').resize((390,844)),(i*400,0))
    W.save('tvrm.png')
asyncio.run(main())
