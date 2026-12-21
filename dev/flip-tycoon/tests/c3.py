import asyncio,sys,re
from playwright.async_api import async_playwright
src=open('bot.py').read();JS=re.search(r'JS="""(.*?)"""',src,re.S).group(1)
WK=int(sys.argv[1]) if len(sys.argv)>1 else 400
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]);ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2);pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]));pg.on('console',lambda m:errs.append('C:'+m.text[:200]) if m.type=='error' else None)
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(800)
        r=await pg.evaluate(JS,WK);print('bot',r['wk'],r['lv'],r['worth'],'devs',r['devs'])
        info=await pg.evaluate("()=>{UI.sheet=null;renderSheet();QUEUE=[];S.cash=5e8;S.lv=5;plotsTick();S.plots.slice(0,2).forEach((p,i)=>{const d=buyPlot(p,0);if(d&&i==0){startBuild(d,'tower',0);d.prog=Math.round(d.wk*.45)}});C3.forceN=0;UI.tab='city';render();return [S.owned.length,S.dev.map(d=>d.t+':'+d.state).join(','),unlockedNB().length]}")
        print('state',info)
        await pg.wait_for_function("document.querySelector('.c3cv')&&!document.querySelector('.c3load')",timeout=120000)
        await pg.evaluate("()=>document.getElementById('c3d').scrollIntoView({block:'center'})");await pg.wait_for_timeout(1500)
        await pg.evaluate("()=>{c3light();c3draw()}");await pg.wait_for_timeout(300);await pg.screenshot(path='c3a.png')
        print('counts',await pg.evaluate("()=>[C3.pick.length,Object.keys(C3.geo).length,C3.sig.slice(0,40)]"))
        await pg.evaluate("()=>{C3.forceN=1;c3light();c3draw()}");await pg.wait_for_timeout(500);await pg.screenshot(path='c3b.png')
        await pg.evaluate("()=>{C3.forceN=0;const d=S.dev.find(x=>x.state==='build');const it=c3items().find(x=>x.t==='dev'&&x.st==='build');C3.dist=13;C3.az=2.2;if(it){const [cx,cy]=C3NB[it.nb];C3.tgt=[cx*8+3,0,cy*8+3]}c3light();c3draw()}");await pg.wait_for_timeout(500);await pg.screenshot(path='c3c.png')
        # tap test: tap center of canvas
        bb=await pg.evaluate("()=>{const r=C3.cv.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]}")
        await pg.mouse.click(bb[0],bb[1]);await pg.wait_for_timeout(500);await pg.screenshot(path='c3d.png')
        print('after tap: sheet',await pg.evaluate("()=>[UI.sheet&&UI.sheet.k,!document.getElementById('c3chip').hidden]"))
        await pg.evaluate("()=>{UI.sheet=null;renderSheet();c3set(false)}");await pg.wait_for_timeout(300)
        print('map mode',await pg.evaluate("()=>[!!document.querySelector('.map svg'),!!document.querySelector('.c3cv'),localStorage.getItem('flip3d')]"))
        await pg.evaluate("()=>c3set(true)");await pg.wait_for_timeout(800)
        print('3d again',await pg.evaluate("()=>[!!document.querySelector('#c3d .c3cv')]"))
        for t in ['market','mine','co','jr','city']:await pg.evaluate(f"()=>{{UI.tab='{t}';render()}}");await pg.wait_for_timeout(200)
        print('errs',errs[:5]);await b.close()
asyncio.run(main())
