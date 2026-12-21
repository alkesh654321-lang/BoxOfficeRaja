import asyncio,re
from playwright.async_api import async_playwright
JS=re.search(r'JS="""(.*?)"""',open('bot.py').read(),re.S).group(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();ctx=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2);pg=await ctx.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:400]))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(700)
        await pg.evaluate(JS,300)
        a=await pg.evaluate("()=>{QUEUE=[];UI.sheet=null;renderSheet();S.lv=6;S.cash=3e6;save();return [S.city.n,S.tier||0,money(S.cash),money(weeklyIncome()),S.owned.filter(h=>h.state==='rent').length]}");print('city A',a)
        await pg.evaluate("()=>openSheet({k:'legask'})");await pg.wait_for_timeout(200);await pg.screenshot(path='em1.png')
        await pg.click('[data-a=leggo]');await pg.wait_for_timeout(300)
        b2=await pg.evaluate("()=>{UI.sheet=null;renderSheet();QUEUE=[];return [S.city.n,S.tier,money(S.cash),cityK(),S.market.slice(0,3).map(h=>money(h.ask)),money(shareIn())]}");print('city B',b2)
        c0=await pg.evaluate("()=>S.cash");await pg.evaluate("()=>{QUEUE=[];nextWeek()}");print('cash gain wk (incl share)',await pg.evaluate(f"()=>money(S.cash-{c0})"))
        await pg.evaluate("()=>{UI.tab='co';render();document.querySelector('[data-a=xmove]').scrollIntoView({block:'center'})}");await pg.wait_for_timeout(200);await pg.screenshot(path='em2.png')
        await pg.click('[data-a=xmove]');await pg.wait_for_timeout(200);await pg.screenshot(path='em3.png')
        before=await pg.evaluate("()=>[S.cash,citiesGet()[0].cash]")
        await pg.click('[data-a=xfree]');await pg.wait_for_timeout(200)
        after=await pg.evaluate("()=>[S.cash,citiesGet()[0].cash,JSON.parse(citiesGet()[0].data).cash]");print('free move: new city +',after[0]-before[0],'internal; old city -',before[1]-after[1])
        await pg.click('[data-a=xtax]');await pg.wait_for_timeout(200)
        a3=await pg.evaluate("()=>[S.cash,citiesGet()[0].cash,S.xfer]");print('taxed move',a3[0]-after[0],'old -',after[1]-a3[1],a3[2])
        await pg.screenshot(path='em4.png')
        # heat
        h=await pg.evaluate("()=>{UI.sheet=null;renderSheet();S.cash=1e8;S.market.filter(h=>!h.auc).slice(0,6).forEach(h=>{S.market=S.market.filter(x=>x!==h);h.bought=S.wk;h.state='own';S.owned.push(h)});const p=heatP();refill();UI.tab='market';render();return [heatN(),p,!!document.querySelector('.note')]}");print('heat',h)
        await pg.screenshot(path='em5.png')
        # go back to old city, check its cash reduced and display
        r=await pg.evaluate("()=>{const id=citiesGet()[0].id;cityGo(id);return [S.city.n,S.tier||0,money(S.cash)]}");print('back to A',r)
        for i in range(3):await pg.evaluate("()=>{QUEUE=[];nextWeek()}")
        print('errs',errs);await b.close()
        from PIL import Image
        W=Image.new('RGB',(5*392,844),'white')
        for i in range(5):W.paste(Image.open(f'em{i+1}.png').resize((390,844)),(i*392,0))
        W.save('emm.png')
asyncio.run(main())
