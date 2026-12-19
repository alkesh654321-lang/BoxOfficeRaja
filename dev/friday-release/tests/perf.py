import asyncio,re,json
from playwright.async_api import async_playwright
src=open('sim.py').read();BOT=re.search(r"BOT=r'''(.*?)'''",src,re.S).group(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        await pg.evaluate(BOT,[7,30,.8])
        await pg.evaluate("()=>{UI.queue=[];UI.sheet=null;$('sheet').innerHTML='';save()}")
        cdp=await pg.context.new_cdp_session(pg);await cdp.send('Emulation.setCPUThrottlingRate',{'rate':6})
        for tab in ['studio','films','emp']:
            r=await pg.evaluate("""(tab)=>{UI.tab=tab;render();const T=[],R=[],K=[];for(let i=0;i<30;i++){UI.queue=[];UI.sheet=null;const a=performance.now();tick();const b=performance.now();render();const c=performance.now();T.push(b-a);R.push(c-b)}
              const s=performance.now();save();const sv=performance.now()-s;const avg=a=>(a.reduce((x,y)=>x+y,0)/a.length).toFixed(1);const mx=a=>Math.max(...a).toFixed(0);
              return {tab,tickAvg:avg(T),tickMax:mx(T),renderAvg:avg(R),renderMax:mx(R),saveMs:sv.toFixed(0),saveKB:Math.round(localStorage.getItem('bor1').length/1024),films:S.films.length,dom:document.getElementsByTagName('*').length}}""",tab)
            print(json.dumps(r))
        await b.close()
asyncio.run(main())
