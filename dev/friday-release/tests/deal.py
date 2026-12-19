import asyncio,re,json,sys
from playwright.async_api import async_playwright
src=open('sim.py').read();BOT=re.search(r"BOT=r'''(.*?)'''",src,re.S).group(1)
T=r'''()=>{UI.queue=[];UI.sheet=null;S.cash+=1e5;S.lvl=Math.max(S.lvl||1,6);if(!empL('tv'))buyEmp('tv');if(!empL('ott'))buyEmp('ott');
 if(cine().br.length<20){CITY.filter(c=>c.t<=3&&!c.w).slice(0,24).forEach(c=>{if(!cine().br.some(b=>b.c===c.id))cine().br.push({id:'z'+c.id,c:c.id,sc:SIZES[c.t][1],pol:1,ren:S.yr,yr:S.yr,paid:1,occ:0})})}
 for(let w=0;w<52*8;w++){tick();UI.sheet=null;UI.queue=[];const acc=()=>doffs().slice().forEach(o=>{if(deals().filter(d=>!d.done&&d.k===o.k).length<2)dealAccept(o.id)});acc();if(w%6===0){S.dAsk=0;dealAsk();acc()}}
 const R={};deals().forEach(d=>{const k=d.k+(d.indie?'-indie':'');R[k]=R[k]||{deals:0,films:0,paid:0,earn:0,win:0,lose:0};const r=R[k];r.deals++;r.films+=d.films.length;r.paid+=d.paid;r.earn+=d.earn;if(d.films.length){d.earn>=d.paid?r.win++:r.lose++}});
 for(const k in R){const r=R[k];r.roi=+(r.earn/r.paid).toFixed(2);r.paid=+r.paid.toFixed(1);r.earn=+r.earn.toFixed(1)}
 const br=cine().br;return {R,yr:S.yr,screens:chainScreens(),trp:+tvc().trp.toFixed(1),subs:+appx().subs.toFixed(1),chainOcc:+(br.reduce((a,b)=>a+(b.occ||0)*b.sc,0)/chainScreens()*100).toFixed(1)}}'''
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        await pg.evaluate(BOT,[int(sys.argv[1]),int(sys.argv[2]),.8])
        r=await pg.evaluate(T);print(json.dumps(r))
        print('errs',errs);await b.close()
asyncio.run(main())
