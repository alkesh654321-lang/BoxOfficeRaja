import asyncio,sys
from playwright.async_api import async_playwright
W=int(sys.argv[1]) if len(sys.argv)>1 else 300
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.add_init_script("sessionStorage.setItem('ss_splash_seen','1')")
        await pg.goto('file:///home/claude/flip/index.html');await pg.wait_for_timeout(400)
        for run in range(3):
            r=await pg.evaluate("""(W)=>{localStorage.clear();S=fresh();syncWorld();refill();S.lv=3;const out=[];const t0=performance.now();
             for(let w=0;w<W;w++){QUEUE=[];nextWeek();if(S.wk%50===0)out.push('w'+S.wk+' '+S.rv.map(x=>x.id.slice(0,4)+':'+(x.w/1e6).toFixed(2)+'M'+(x.bust?'!'+x.bust:'')).join(' '))}
             out.push('props '+S.rv.map(x=>x.props.length+'/'+x.blds.length+' p'+Math.round(x.profit/1000)+'k d'+Math.round(x.debt/1000)+'k').join(' | '));out.push('ms/wk '+((performance.now()-t0)/W).toFixed(1)+' save KB '+Math.round(JSON.stringify(S).length/1024));return out.join('\\n')}""",W)
            print(r);print('--')
        print('errs',errs[:3]);await b.close()
asyncio.run(main())
