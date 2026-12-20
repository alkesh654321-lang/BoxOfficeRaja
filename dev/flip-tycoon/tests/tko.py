import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2);pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:300]))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(800)
        # grow the world so rivals own things
        await pg.evaluate("()=>{UI.sheet=null;renderSheet();S.lv=4;for(let i=0;i<220;i++){QUEUE=[];nextWeek()}S.cash=9e7;QUEUE=[];render()}")
        # A) new-style buyout
        r=await pg.evaluate("""()=>{const x=S.rv.slice().sort((a,b)=>b.props.length-a.props.length)[0];const before=[S.owned.length,S.dev.length,Math.round(S.cash),Math.round(netWorth())];const info=[x.id,x.props.length,x.blds.length,Math.round(x.cash),Math.round(x.debt),Math.round(x.w)];
          buyout(x.id);const q=QUEUE.find(q=>q.k==='takeover');return {rival:info,before,after:[S.owned.length,S.dev.length,Math.round(S.cash),Math.round(netWorth())],sheet:q&&q.o}}""")
        print('NEW BUYOUT',r)
        await pg.evaluate("()=>{UI.sheet=null;nextQueue()}");await pg.wait_for_timeout(300);await pg.screenshot(path='t1.png')
        # B) old-style acquisition (like the player's save): mark another rival acquired the old way, save, reload in a new tab
        await pg.evaluate("""()=>{UI.sheet=null;QUEUE=[];const x=S.rv.find(q=>!S.acq.some(a=>a.id===q.id)&&q.props.length);window.OLD=[x.id,x.props.length,x.blds.length];S.acq.push({id:x.id,val:r500(x.w*.55),inc:1000,wk:S.wk});save()}""")
        old=await pg.evaluate("OLD");o2=await pg.evaluate("[S.owned.length,S.dev.length,Math.round(S.cash)]")
        pg2=await ctx.new_page();pg2.on('pageerror',lambda e:errs.append(str(e.stack)[:300]))
        await pg2.goto('file:///home/claude/flip/index.html');await pg2.wait_for_timeout(900)
        r2=await pg2.evaluate("[UI.sheet&&UI.sheet.k,S.owned.length,S.dev.length,Math.round(S.cash),S.acq.map(a=>a.id+':'+(a.xfer?'done':'old'))]")
        print('OLD ACQUISITION rival had',old,'player before',o2,'after reload',r2)
        await pg2.screenshot(path='t2.png')
        print('errs',errs[:3]);await b.close()
        from PIL import Image
        W=Image.new('RGB',(2*392,850),'white')
        for i in range(2):W.paste(Image.open(f't{i+1}.png').resize((390,844)),(i*392,0))
        W.save('tm.png')
asyncio.run(main())
