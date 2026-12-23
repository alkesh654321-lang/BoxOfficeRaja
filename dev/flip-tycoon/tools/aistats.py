# Analyses an aisim log: pacing, repetition, character presence, Ava accuracy.
import json,re,sys,collections,statistics as stt
D=json.load(open(sys.argv[1]));W=int(sys.argv[2]) if len(sys.argv)>2 else 624
def norm(t):return re.sub(r'\$[\d.,]+[kMB]?|\d+','#',t)
MOM={'story','paper','find','surprise','deal','lmk','crew','takeover','duelres','drama','amb','league','sigdone','ms','rival','offerx','scen'}
for run in D:
  ev=run['ev'];mom=[e for e in ev if e['k']!='news']
  kinds=collections.Counter((e['k']+(':'+e['arc'] if e['arc'] else '')) for e in mom)
  wk=sorted(set(e['w'] for e in mom));gaps=[b-a for a,b in zip([0]+wk,wk+[W])]
  per_year=[sum(1 for e in mom if y*52<e['w']<=(y+1)*52) for y in range(W//52)]
  texts=[norm(e['t']) for e in mom if e['t']];rep=collections.Counter(texts)
  dup=sum(c-1 for c in rep.values() if c>1)
  st=[e for e in mom if e['k']=='story'];who=collections.Counter(e['who'] for e in st)
  print(f"seed {run['seed']}: moments {len(mom)}  per year {per_year}")
  print(f"  longest quiet stretch {max(gaps)} wks, quiet stretches >=8 wks: {sum(1 for g in gaps if g>=8)}, median gap {stt.median(gaps)}")
  print(f"  repeated texts: {dup} of {len(texts)} ({round(100*dup/max(1,len(texts)))}%)  top repeats: {[ (t[:60],c) for t,c in rep.most_common(4)]}")
  print(f"  kinds: {kinds.most_common(14)}")
  print(f"  who speaks (stories): {who.most_common(8)}")
  d=run['deal']
  if d:
    err=[abs(x['act']-x['pred'])/max(1000,abs(x['pred'])) for x in d];bias=[x['act']-x['pred'] for x in d]
    print(f"  Ava/evalDeal predictions on {len(d)} flips: median error {round(100*stt.median(err))}%, mean bias {round(stt.mean(bias))} (actual minus predicted)")
  print('  end:',run['st'],run['bot'])
