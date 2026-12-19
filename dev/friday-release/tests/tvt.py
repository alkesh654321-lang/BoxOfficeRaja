import asyncio,re
from playwright.async_api import async_playwright
src=open('sim.py').read();BOT=re.search(r"BOT=r'''(.*?)'''",src,re.S).group(1)
T=open('excl.py').read();T=re.search(r"\nT=r'''(.*?)'''",T,re.S).group(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        await pg.evaluate(BOT,[7,12,.8]);r=await pg.evaluate(T);print('excl',{k:r[k] for k in ['gross','rev','v','scr']})
        print(await pg.evaluate("""()=>{const f=S.films.filter(x=>x.final&&!x.excl).slice(-3);return f.map(x=>[x.title,x.yr,x.gross.toFixed(1),(x.gross*.45).toFixed(1),x.v])}"""))
        print(await pg.evaluate("""()=>{if(!empL('tv'))buyEmp('tv');const t=tvc();const out=[];const fl=S.films.filter(f=>f.final);const f=fl.find(x=>tvFree(x));const g=fl.find(x=>!tvFree(x));
          for(let i=0;i<3;i++){const a=t.trp;f.tvL=0;tvAir(f.id);out.push(['air',f.title,a.toFixed(2),t.trp.toFixed(2)])}
          if(g){const c=S.cash;tvBuy(g.id);out.push(['buy',g.title,(c-S.cash).toFixed(2),tvFree(g)])};return out}"""))
        await pg.evaluate("()=>{UI.tab='emp';render();UI.sheet={k:'tvlib'};renderSheet()}");await pg.wait_for_timeout(400);await pg.screenshot(path='tv1.png')
        await pg.evaluate("id=>{UI.sheet={k:'film',id};renderSheet()}",r['id']);await pg.wait_for_timeout(400)
        el=await pg.query_selector('text=Popcorn');await el.scroll_into_view_if_needed();await pg.screenshot(path='tv2.png')
        await pg.evaluate("()=>{UI.sheet=null;renderSheet();UI.tab='emp';render()}");el=await pg.query_selector('text=Show an old film');await el.scroll_into_view_if_needed();await el.click();await pg.wait_for_timeout(300)
        bt=await pg.query_selector('[data-a=tvair]');await bt.click();await pg.wait_for_timeout(300);await pg.screenshot(path='tv3.png')
        print('errs',errs);await b.close()
    from PIL import Image
    W=Image.new('RGB',(1200,844),'white')
    for i in range(3):W.paste(Image.open(f'tv{i+1}.png').resize((390,844)),(i*400,0))
    W.save('tvm.png')
asyncio.run(main())
