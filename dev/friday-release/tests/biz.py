import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page()
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/film/index.html');await pg.wait_for_timeout(300)
        r=await pg.evaluate("""()=>{localStorage.clear();fresh();S.yr=2010;S.cash=1e5;S.lvl=6;S.office=3;
          ['pun','ahm','jai','pat','koc','mum','del','hyd','idr','guw'].forEach((c,i)=>{if(i>=5)cine().br.push({id:'x'+i,c,sc:8,pol:1,ren:S.yr,yr:S.yr,paid:buildCost(gCity(c),8)});else openBranch(c,8)});
          S.emp={tv:1,ott:1,park:1,school:1};S.yr=2017;
          for(let i=0;i<120;i++){UI.sheet=null;UI.queue=[];bizTick();S.wk++;if(S.wk>52){S.wk=1;S.yr++}}
          const out=cine().br.map(b=>{const c=gCity(b.c);return [c.n,POL[b.pol].n,Math.round(b.occ*100)+'%',(b.lp*52).toFixed(1)+'/yr','build '+(b.paid||buildCost(c,8)).toFixed(0),'payback '+((b.paid||buildCost(c,8))/(b.lp*52)).toFixed(1)]});
          // premium in mumbai, budget in patna
          const mb=cine().br.find(b=>b.c==='mum'),pb=cine().br.find(b=>b.c==='pat');const res=[];for(const pol of [0,1,2]){mb.pol=pol;pb.pol=pol;let m=0,pt=0;for(let i=0;i<20;i++){m+=brWeek(mb);pt+=brWeek(pb)}res.push([POL[pol].n,'Mumbai',(m/20*52).toFixed(1),'Patna',(pt/20*52).toFixed(1)])}
          return {out,res,tv:[tvc().trp,tvWeek()*52],app:[appx().subs,appWeek()*52],park:[S.parkV,parkWeek()*52],era:era(),costs:EMP.map(e=>[e.id,empCost(e).toFixed(0)])}}""")
        for o in r['out']: print(o)
        for o in r['res']: print(o)
        print('tv',r['tv'],'app',r['app'],'park',r['park'],'era',r['era'],r['costs'])
        print(errs);await b.close()
asyncio.run(main())
