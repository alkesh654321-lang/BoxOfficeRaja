# usage: python3 addgrid.py grid.png thr,hor,soc,bio   (a name may repeat a genre to add a variant, e.g. act)
import sys,base64,re,subprocess,os
os.chdir('/home/claude/fr-art')
names=sys.argv[2].split(',')
tmp=[f'{n}__{i}' for i,n in enumerate(names)]
subprocess.run(['python3','slice.py',sys.argv[1],','.join(tmp)],check=True)
p='/home/claude/film/part25.js';s=open(p).read()
m=re.search(r'const GA=\{(.*?)\};\n',s,re.S);body=m.group(1)
ga={}
for k,v in re.findall(r"(\w+):\[(.*?)\](?=,\w+:\[|$)",body,re.S):ga[k]=[x for x in re.findall(r"'(data:[^']*)'",v)]
for n,t in zip(names,tmp):
    os.replace(f'g-{t}.webp',f'g-{n}{len(ga.get(n,[]))+1 if n in ga else ""}.webp');fn=f'g-{n}{len(ga.get(n,[]))+1 if n in ga else ""}.webp'
    if os.path.exists(f'g-{t}.png'):os.remove(f'g-{t}.png')
    ga.setdefault(n,[]).append('data:image/webp;base64,'+base64.b64encode(open(fn,'rb').read()).decode())
new='const GA={'+','.join(f"{k}:["+",".join(f"'{u}'" for u in v)+"]" for k,v in ga.items())+'};\n'
s=s[:m.start()]+new+s[m.end():];open(p,'w').write(s)
print({k:len(v) for k,v in ga.items()})
