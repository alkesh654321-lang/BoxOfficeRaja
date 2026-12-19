import re,sys
def parse(css):
    out=[];i=0;n=len(css)
    while i<n:
        j=css.find('{',i)
        if j<0:break
        sel=css[i:j].strip()
        if sel.startswith('@'):
            d=1;k=j+1
            while d:
                if css[k]=='{':d+=1
                elif css[k]=='}':d-=1
                k+=1
            out.append(('raw',css[i:k].strip()));i=k
        else:
            k=css.index('}',j);out.append(('rule',sel,css[j+1:k]));i=k+1
    return out
def decls(body):
    r=[]
    for d in re.split(r';(?![^(]*\))',body):
        d=d.strip()
        if ':' in d:p,v=d.split(':',1);r.append((p.strip(),v.strip()))
    return r
def norm(s):return re.sub(r'\s+',' ',s.strip())
css=sys.stdin.read();R=parse(css)
# property-wise: for each (selector, prop) the final value; a decl at index i can be moved to the last occurrence index L of its selector if no rule with different selector between i and L sets the same prop (or shorthand family)
fam=lambda p:p.split('-')[0]
last={};
for idx,r in enumerate(R):
    if r[0]=='rule':last[norm(r[1])]=idx
keep=[[] for _ in R];extra=[[] for _ in R]
for idx,r in enumerate(R):
    if r[0]!='rule':continue
    s=norm(r[1]);L=last[s]
    for p,v in decls(r[2]):
        if idx==L:keep[idx].append((p,v));continue
        # later same selector overrides same prop? drop
        later=[pp for t in range(idx+1,L+1) if R[t][0]=='rule' and norm(R[t][1])==s for pp,_ in decls(R[t][2])]
        if p in later:continue
        conflict=any(R[t][0]=='raw' or (norm(R[t][1])!=s and any(fam(pp)==fam(p) for pp,_ in decls(R[t][2]))) for t in range(idx+1,L) if (R[t][0]=='raw' and ('@media' in R[t][1] and s in R[t][1])) or R[t][0]=='rule')
        if conflict:keep[idx].append((p,v))
        else:extra[L].append((p,v))
outp=[]
for idx,r in enumerate(R):
    if r[0]=='raw':outp.append(r[1]);continue
    ds=extra[idx]+keep[idx]
    # dedupe keeping last
    seen={};
    for p,v in ds:seen.pop(p,None);seen[p]=v
    if seen:outp.append(norm(r[1])+'{'+';'.join(p+':'+v for p,v in seen.items())+'}')
sys.stdout.write('\n'.join(outp))
