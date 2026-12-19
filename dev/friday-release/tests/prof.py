import asyncio,re,json
from playwright.async_api import async_playwright
src=open('sim.py').read();BOT=re.search(r"BOT=r'''(.*?)'''",src,re.S).group(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page()
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        await pg.evaluate(BOT,[7,30,.8])
        r=await pg.evaluate("""()=>{UI.queue=[];UI.sheet=null;const names=['bizTick','dealTick','tvAuto','rosterTick','ctrTick','rivalWeek','achCheck','maybeIndEvent','save','netWorth','natBO','mktSat','filmPull','brWeek','fullCapW','exWeekG','ledBiz'];const t={};
          names.forEach(n=>{if(typeof window[n]!=='function')return;const f=window[n];t[n]=0;window[n]=function(){const a=performance.now();try{return f.apply(this,arguments)}finally{t[n]+=performance.now()-a}}});
          const a=performance.now();for(let i=0;i<52;i++){UI.queue=[];UI.sheet=null;tick()}const tot=performance.now()-a;
          return {totalMsPerWeek:+(tot/52).toFixed(2),perWeek:Object.fromEntries(Object.entries(t).map(([k,v])=>[k,+(v/52).toFixed(2)]).sort((x,y)=>y[1]-x[1]))}}""")
        print(json.dumps(r));await b.close()
asyncio.run(main())
