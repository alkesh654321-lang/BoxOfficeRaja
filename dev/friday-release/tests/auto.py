import asyncio,re
from playwright.async_api import async_playwright
src=open('sim.py').read();BOT=re.search(r"BOT=r'''(.*?)'''",src,re.S).group(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844},device_scale_factor=2)
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        await pg.evaluate(BOT,[11,20,.8])
        r=await pg.evaluate("""()=>{if(!empL('tv'))buyEmp('tv');const snap=JSON.stringify(S),out=[];
          for(const [a,age] of [[0,3],[1,3],[2,3],[3,3],[1,10]]){S=JSON.parse(snap);S.prods=[];const t=tvc();t.auto=a;t.autoAge=age;let prof=0,trp=0,shows=0;const c0=S.films.reduce((x,f)=>x+(f.tvA||[]).length,0);
            for(let w=0;w<104;w++){UI.sheet=null;UI.queue=[];const y0=S.biz.y.tv;tick();if(S.wk===1&&S.biz.last)prof+=0;trp+=tvc().trp}
            out.push({auto:a,age,avgTRP:+(trp/104).toFixed(2),tvProfit2y:+((S.biz.last?S.biz.last.tv:0)+S.biz.y.tv).toFixed(1),shows:S.films.reduce((x,f)=>x+(f.tvA||[]).length,0)-c0,ready:tvAutoList().length,films:S.films.filter(f=>f.final&&tvFree(f)).length})}return out}""")
        for x in r:print(x)
        await pg.evaluate("()=>{UI.sheet=null;UI.queue=[];$('sheet').innerHTML='';tvc().auto=2;UI.tab='emp';UI.et='biz';render()}");await pg.wait_for_timeout(200)
        el=await pg.query_selector('text=Automatic movie nights');await el.scroll_into_view_if_needed();await pg.screenshot(path='auto.png')
        print('errs',errs);await b.close()
asyncio.run(main())
