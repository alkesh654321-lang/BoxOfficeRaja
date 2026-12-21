import asyncio,re
from playwright.async_api import async_playwright
JS=re.search(r'JS="""(.*?)"""',open('bot.py').read(),re.S).group(1)
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e.stack)[:300]));pg.on('console',lambda m:errs.append('C:'+m.text[:300]) if m.type=='error' and 'TUNNEL' not in m.text else None)
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(700)
        # fresh game: buy a house, open plan
        r=await pg.evaluate("""()=>{QUEUE=[];UI.sheet=null;renderSheet();const h=S.market.filter(x=>!x.auc)[0];S.cash=1e6;h.state='own';h.bought=S.wk;h.paid=h.ask;h.spent=0;h.tasks=[];h.before={c:{...h.c},q:{...h.q}};S.market=S.market.filter(x=>x!==h);S.owned.push(h);openSheet({k:'plan',id:h.id});return [UI.sheet&&UI.sheet.k,(document.getElementById('flipErr')||{}).x,localStorage.getItem('flipErr')]}""")
        print('fresh',r)
        r=await pg.evaluate("()=>{const h=S.owned[0];UI.sheet=null;renderSheet();openSheet({k:'mine',id:h.id});const b=document.querySelector('#sh [data-a=plan]');return b?b.outerHTML.slice(0,200):'no plan button'}");print(r)
        btn=await pg.query_selector('#sh [data-a=plan]')
        if btn: await btn.click();await pg.wait_for_timeout(300)
        print('after click',await pg.evaluate("()=>[UI.sheet&&UI.sheet.k,localStorage.getItem('flipErr')]"))
        await pg.evaluate(JS,250)
        r=await pg.evaluate("""()=>{const out=[];QUEUE=[];S.owned.forEach(h=>{UI.sheet=null;localStorage.removeItem('flipErr');try{openSheet({k:'plan',id:h.id})}catch(e){out.push('throw '+e)}out.push(h.state+':'+(UI.sheet?'ok':'FAIL '+localStorage.getItem('flipErr')))});return out}""")
        print('mid-game',r)
        print('errs',errs[:5]);await b.close()
asyncio.run(main())
