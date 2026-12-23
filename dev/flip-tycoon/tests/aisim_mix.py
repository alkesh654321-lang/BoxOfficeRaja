# Records every moment a player would see over N weeks, for several seeds. Output: JSON log for analysis.
import asyncio,re,sys,json
from playwright.async_api import async_playwright
JS=re.search(r'JS="""(.*?)"""',open('bot.py').read(),re.S).group(1)
WK=int(sys.argv[1]);SEEDS=[int(x) for x in sys.argv[2].split(',')];OUT=sys.argv[3]
HOOK="""()=>{window.__ev=[];const _q=queue;queue=function(o){try{__ev.push({w:S.wk,k:o.k,arc:o.arc||'',who:o.who||'',t:String(o.t||o.h||o.title||o.head||'').slice(0,240)})}catch(e){}return _q.apply(this,arguments)};
 const _n=news;news=function(t){try{__ev.push({w:S.wk,k:'news',t:String(t).slice(0,200)})}catch(e){}return _n.apply(this,arguments)};
 if(typeof bannerPush==='function'){}
 const _tl=tell;tell=function(arc,step,o){const r=_tl.apply(this,arguments);if(r&&["rk","rv","tgt","jv"].includes(arc)){const ops=o.ops.map(x=>x[1]);let a=arc==="jv"?"jvyes":ops[Math.floor(Math.random()*ops.length)];try{storyAct({...o,arc},a)}catch(e){}}return r};window.__deal=[];const _b=buy;buy=function(h,p,l){let pred=null;try{const e=evalDeal(h);pred=e&&e.p}catch(_){}const r=_b.apply(this,arguments);if(S.owned.includes(h))h.__pred=pred,h.__paid=p;return r};
 const _s=sell;sell=function(h,o){const pre=h.__pred;const cost=(h.paid||0)+(h.spent||0);const r=_s.apply(this,arguments);if(pre!=null)__deal.push({pred:pre,act:(o&&o.amt||0)-cost});return r}}"""
async def main():
    res=[]
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for sd in SEEDS:
            pg=await b.new_page()
            await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1');window.setInterval=()=>0;")
            await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(500)
            await pg.evaluate("s=>{let x=s;Math.random=()=>{x=(x*16807)%2147483647;return (x-1)/2147483646}}",sd)
            await pg.evaluate(HOOK)
            r=await pg.evaluate(JS,WK)
            ev=await pg.evaluate("()=>__ev");dl=await pg.evaluate("()=>__deal")
            st=await pg.evaluate("()=>({nem:S.nem,heat:S.heat,lv:S.lv,nw:Math.round(netWorth()),rank:richList().findIndex(x=>x.id==='me')+1,flips:S.flips})")
            res.append({'seed':sd,'ev':ev,'deal':dl,'st':st,'bot':r.get('lvAt',[])[-3:]});await pg.close()
        await b.close()
    json.dump(res,open(OUT,'w'))
    print('saved',OUT,[len(x['ev']) for x in res])
asyncio.run(main())
