# Opens every main window (sheet) in: a fresh game (week 1), a new legacy city (week 1), and mid-game.
import asyncio,re
from playwright.async_api import async_playwright
JS=re.search(r'JS="""(.*?)"""',open('bot.py').read(),re.S).group(1)
SHEETS="""()=>{const out=[];const tryS=(s)=>{localStorage.removeItem('flipErr');UI.sheet=null;try{openSheet(s)}catch(e){out.push(s.k+' THROW '+e.message);return}const e=localStorage.getItem('flipErr');if(e&&!UI.sheet)out.push(s.k+(s.id?'#'+s.id:'')+' FAIL '+JSON.parse(e).m);else if(UI.sheet&&!UI.sheet.must&&UI.sheet.k!=='story'&&(!document.querySelector('#sh [data-a=close], #sh [data-a=closeq]')||!document.querySelector('#sh .x')))out.push(s.k+(s.id?'#'+s.id:'')+(s.sk?'#'+s.sk:'')+' NO-EXIT')};
 QUEUE=[];S.cash=Math.max(S.cash,2e6);
 if(!S.owned.length){const h=S.market.filter(x=>!x.auc)[0];if(h){h.state='own';h.bought=S.wk;h.paid=h.ask;h.spent=0;h.tasks=[];h.before={c:{...h.c},q:{...h.q}};S.market=S.market.filter(x=>x!==h);S.owned.push(h)}}
 S.market.forEach(h=>tryS({k:'list',id:h.id}));S.owned.forEach(h=>{tryS({k:'mine',id:h.id});if(h.state==='own')tryS({k:'plan',id:h.id});if(h.state==='own'||h.state==='sale')tryS({k:'sellp',id:h.id})});
 S.dev.forEach(d=>{tryS({k:'dev',id:d.id});if(d.state==='plot')tryS({k:'bplan',id:d.id})});(S.plots||[]).forEach(p=>tryS({k:'plot',id:p.id}));
 S.rv.forEach(x=>tryS({k:'rival',id:x.id}));['welcome','news','backup','reset','perks','legask','gal','move','hqid'].forEach(k=>tryS({k}));tryS({k:'amb',a:AMB[0].k});tryS({k:'league',lg:1,rew:1000});tryS({k:'league',lg:4});
 (typeof SIG!=='undefined'?SIG:[]).forEach(g=>tryS({k:'sig',sk:g.k}));const keepOn=S.lmkOn,keepL=S.lmk;LMK.forEach(L=>{S.lmkOn=null;tryS({k:'lmk',lk:L.k});S.lmkOn={k:L.k,price:9e9,until:S.wk+4};tryS({k:'lmk',lk:L.k});S.lmkOn=null;S.lmk=[...(keepL||[]),{k:L.k,v:5e5,paid:4e5,earned:0}];tryS({k:'lmk',lk:L.k});S.lmk=keepL});S.lmkOn=keepOn;
 ['market','mine','city','co','jr'].forEach(t=>{UI.sheet=null;UI.tab=t;localStorage.removeItem('flipErr');render();if(/Something went wrong/.test(document.getElementById('mn').innerText))out.push('TAB '+t+' FAIL '+localStorage.getItem('flipErr'))});
 UI.sheet=null;renderSheet();return out}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(700)
        await pg.evaluate("()=>{C3.on=false}")
        print('fresh week 1:',await pg.evaluate(SHEETS))
        await pg.evaluate("()=>{S.lv=6;startLegacy();QUEUE=[]}")
        print('new legacy city week 1:',await pg.evaluate(SHEETS))
        await pg.evaluate(JS,300)
        print('mid-game:',await pg.evaluate(SHEETS))
        await pg.evaluate("()=>{S.lv=6;startLegacy();QUEUE=[];const c=citiesGet()[0];if(c)cityGo(c.id);QUEUE=[]}")
        print('switched back city:',await pg.evaluate(SHEETS))
        print('errs',errs[:5]);await b.close()
asyncio.run(main())
