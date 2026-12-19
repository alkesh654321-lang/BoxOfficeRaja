import asyncio,sys
from playwright.async_api import async_playwright
JS=r'''([seed,steps])=>{let x=seed*7919+1;const rr=()=>{x=(x*1664525+1013904223)%4294967296;return x/4294967296};const errs=[];const kinds={};
 window.onerror=(m)=>{errs.push(String(m).slice(0,150))};
 for(let i=0;i<steps;i++){
  try{const els=[...document.querySelectorAll('[data-a]')].filter(e=>!e.disabled&&e.offsetParent!==null&&!['restart','restart2'].includes(e.dataset.a));
   if(!els.length||rr()<.1){if(!UI.sheet)tick();continue}
   let pool=els;if(UI.sheet&&(UI.sheet.k==='new'||UI.sheet.k==='ctr')&&rr()<.97)pool=els.filter(e=>e.dataset.a!=='close'&&e.dataset.a!=='wback'&&e.dataset.a!=='wxno');if(UI.sheet&&UI.sheet.k==='new'&&rr()<.35){const n=pool.find(e=>e.dataset.a==='wnext'||e.dataset.a==='wstart');if(n)pool=[n]}if(!UI.sheet&&rr()<.15){const n=els.find(e=>e.dataset.a==='new');if(n)pool=[n]}if(!pool.length)pool=els;const e=pool[Math.floor(rr()*pool.length)];kinds[e.dataset.a]=(kinds[e.dataset.a]||0)+1;
   const t=document.getElementById('ttl');if(t&&rr()<.5){t.value='Film '+i;t.dispatchEvent(new Event('input',{bubbles:true}))}
   const rg=document.querySelector('input[type=range]');if(rg&&rr()<.3){rg.value=String(Math.floor(rr()*100));rg.dispatchEvent(new Event('input',{bubbles:true}))}
   e.dispatchEvent(new MouseEvent('click',{bubbles:true}))}catch(er){errs.push(String(er&&er.stack||er).slice(0,200))}}
 return {errs:[...new Set(errs)].slice(0,8),state:[S.yr,S.films.length,S.prods.length,Math.round(S.cash),ctr().done||0,cine().br.length,Object.keys(S.ach||{}).length],kinds:Object.entries(kinds).sort((a,b)=>b[1]-a[1]).length}}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page(viewport={'width':390,'height':844})
        perr=[];pg.on('pageerror',lambda e:perr.append(str(e)[:200]))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1');addEventListener('load',()=>setTimeout(()=>{const t=document.getElementById('title');t&&t.remove()},50))")
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        for seed in range(1,4):
            await pg.evaluate(f"()=>{{localStorage.clear();fresh();UI.queue=[];UI.sheet=null;$('sheet').innerHTML='';S.cash={[1,50,500,5000][seed%4]};S.fame={[5,40,80,100][seed%4]};S.rp=300;S.office={seed%4};S.yr={1995+seed*4};S.un.dept=['dub','vfx','script'];S.emp={{school:1,tv:1,ott:1,park:1}};render()}}")
            r=await pg.evaluate(JS,[seed,4000])
            print(seed,r)
        print('pageerrors',perr[:8]);await b.close()
asyncio.run(main())
