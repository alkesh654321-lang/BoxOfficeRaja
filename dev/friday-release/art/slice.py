import sys,io
from PIL import Image
import numpy as np
def runs(v,th=.9):
    r=[];st=None
    for i,x in enumerate(v>th):
        if x and st is None:st=i
        if not x and st is not None:r.append((st,i-1));st=None
    if st is not None:r.append((st,len(v)-1))
    return r
def slice4(path):
    im=Image.open(path).convert('RGB');a=np.array(im).astype(int);H,W,_=a.shape
    white=a.min(axis=2)>240
    cr=[r for r in runs(white.mean(axis=0)) if 0.3*W<r[0]<0.7*W];rr=[r for r in runs(white.mean(axis=1)) if 0.3*H<r[0]<0.7*H]
    cx0,cx1=cr[0][0],cr[-1][1];ry0,ry1=rr[0][0],rr[-1][1]
    boxes=[(0,0,cx0,ry0),(cx1+1,0,W,ry0),(0,ry1+1,cx0,H),(cx1+1,ry1+1,W,H)]
    out=[]
    for b in boxes:
        c=im.crop(b);ca=np.array(c).astype(int);w=ca.min(axis=2)>240
        # trim outer white margins
        cols=np.where(w.mean(axis=0)<.6)[0];rows=np.where(w.mean(axis=1)<.6)[0]
        c=c.crop((cols[0],rows[0],cols[-1]+1,rows[-1]+1));out.append(c)
    return out
if __name__=='__main__':
    names=sys.argv[2].split(',')
    for n,c in zip(names,slice4(sys.argv[1])):
        # fit to 2:3
        w,h=c.size;tw=min(w,round(h*2/3));th=round(tw*1.5)
        if th>h:th=h;tw=round(h*2/3)
        x=(w-tw)//2;y=(h-th)//2;c=c.crop((x,y,x+tw,y+th)).resize((360,540),Image.LANCZOS)
        b=io.BytesIO();c.save(b,'WEBP',quality=68,method=6);open(f'g-{n}.webp','wb').write(b.getvalue());c.save(f'g-{n}.png');print(n,c.size,len(b.getvalue()))
