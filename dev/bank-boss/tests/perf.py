import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for F in ['/home/claude/bank/orig.html','/home/claude/bank/index.html']:
            pg=await b.new_page(viewport={'width':390,'height':844});await pg.goto('file://'+F);await pg.evaluate("localStorage.clear()");await pg.reload();await pg.wait_for_timeout(500)
            await pg.evaluate("()=>{for(let i=0;i<30;i++){UI.sheet=null;endQuarter()}UI.sheet=null;render()}")
            cdp=await pg.context.new_cdp_session(pg);await cdp.send('Emulation.setCPUThrottlingRate',{'rate':6})
            r=await pg.evaluate("""()=>{const out={};for(const t of ['desk','loans','funds','net','cap']){UI.tab=t;const T=[];for(let i=0;i<10;i++){const a=performance.now();render();T.push(performance.now()-a)}out[t]=Math.round(T.reduce((x,y)=>x+y)/T.length)}
              const a=performance.now();UI.sheet=null;endQuarter();out.endQuarter=Math.round(performance.now()-a);const s=performance.now();save();out.save=Math.round(performance.now()-s);out.saveKB=Math.round(localStorage.getItem('bank1').length/1024);return out}""")
            print(F.split('/')[-1],r);await cdp.send('Emulation.setCPUThrottlingRate',{'rate':1});await pg.close()
        await b.close()
asyncio.run(main())
