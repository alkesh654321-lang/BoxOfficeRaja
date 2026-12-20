import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        # make a v1 save with old build
        await pg.goto('file:///home/claude/flip/backups/v1.0-pre2.html');await pg.wait_for_timeout(400)
        await pg.evaluate("()=>{for(let i=0;i<30;i++){nextWeek()};const h=S.market[0];buy(h,h.ask,1);S.goal={k:'inspect',v:1,wk:1,done:0,rew:3000};save()}")
        v1=await pg.evaluate("JSON.parse(localStorage.getItem('flip1')).v")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(500)
        r=await pg.evaluate("({v:S.v,ver:S.ver,wk:S.wk,owned:S.owned.length,rv:S.rv.length,con:S.con.length,sheet:UI.sheet&&UI.sheet.k})")
        for t in ['market','mine','city','co','jr']:
            await pg.evaluate(f"()=>{{UI.sheet=null;renderSheet();UI.tab='{t}';render()}}")
        await pg.evaluate("()=>{for(let i=0;i<60;i++){nextWeek();QUEUE=[]};render()}")
        # backup roundtrip
        ok=await pg.evaluate("()=>{const c=exportSave(),w=S.wk;S.wk=1;return importSave(c)&&S.wk===w}")
        print('v1save',v1,r,'backup',ok,'errs',errs)
        await b.close()
asyncio.run(main())
