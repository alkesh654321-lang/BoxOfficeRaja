# Behaviour fingerprint: seeded random, bot plays N weeks, then dumps key numbers + rendered text of every tab.
import asyncio,re,sys,json,hashlib
from playwright.async_api import async_playwright
JS=re.search(r'JS="""(.*?)"""',open('bot.py').read(),re.S).group(1)
SEED="""(()=>{let s=12345;window.__rs=n=>{s=n};Math.random=()=>{s=(s*16807)%2147483647;return (s-1)/2147483646};const D=Date.now;let t=1797800000000;Date.now=()=>t;})();sessionStorage.setItem('ss_splash_seen','1');window.__tq=[];window.setTimeout=(f)=>{if(typeof f==='function')__tq.push(f);return 0};window.setInterval=()=>0;window.requestAnimationFrame=()=>0;window.__flush=()=>{for(let r=0;r<5&&__tq.length;r++){const q=__tq.splice(0);q.forEach(f=>{try{f()}catch(e){}})}};"""
async def main():
    out=sys.argv[1]
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
        await pg.add_init_script(SEED);await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(600)
        await pg.evaluate("()=>{__flush();__rs(777);CLK.on=0;window.__tr=[];const _nw=nextWeek;nextWeek=function(){_nw();__tr.push(JSON.stringify(S).length+':'+Math.round(S.cash)+':'+Math.random())}}");r=await pg.evaluate(JS,400)
        tabs={}
        for t in ['market','mine','city','co','jr']:
            tabs[t]=await pg.evaluate(f"()=>{{QUEUE=[];UI.sheet=null;C3.on=false;UI.tab='{t}';render();__flush();return document.getElementById('mn').innerText}}")
        st=await pg.evaluate("()=>JSON.stringify({wk:S.wk,cash:Math.round(S.cash),nw:Math.round(netWorth()),inc:Math.round(weeklyIncome()),own:S.owned.length,dev:S.dev.length,rv:S.rv.map(x=>Math.round(x.w||0)),ms:S.ms,lv:S.lv})")
        tr=await pg.evaluate('()=>__tr');json.dump({'tr':tr,'bot':r,'state':st,'tabs':tabs,'errs':errs},open(out,'w'),indent=0)
        print(out,hashlib.md5(json.dumps([r,st,tabs]).encode()).hexdigest(),'errs',errs[:3]);await b.close()
asyncio.run(main())
