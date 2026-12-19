import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context();pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/backups/v6_before_biz.html');await pg.wait_for_timeout(300)
        await pg.evaluate("""()=>{localStorage.clear();fresh();S.yr=2018;S.cash=500;S.emp={cin:3,tv:2,ott:1,school:1};S.empPaid=200;save()}""")
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(500)
        r=await pg.evaluate("""()=>{for(let i=0;i<60;i++){UI.sheet=null;UI.queue=[];tick()}UI.tab='emp';render();return [cine().br.map(b=>b.c+':'+b.sc).join(' '),S.emp.cin,Math.round(appx().subs),tvc().trp.toFixed(2),Math.round(S.cash)]}""")
        print(r,errs);await b.close()
asyncio.run(main())
