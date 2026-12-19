import sys
from PIL import Image,ImageFilter
import numpy as np
from collections import deque
def cutout(path,tol=38):
    im=Image.open(path).convert('RGB');a=np.array(im).astype(int);H,W,_=a.shape
    bg=np.median(np.concatenate([a[0:8].reshape(-1,3),a[:,0:8].reshape(-1,3),a[:,-8:].reshape(-1,3)]),axis=0)
    d=np.abs(a-bg).sum(axis=2);seen=np.zeros((H,W),bool);q=deque()
    for x in range(W):q.append((0,x))
    for y in range(H):q.append((y,0));q.append((y,W-1))
    while q:
        y,x=q.popleft()
        if seen[y,x] or d[y,x]>tol:continue
        seen[y,x]=True
        if y>0:q.append((y-1,x))
        if y<H-1:q.append((y+1,x))
        if x>0:q.append((y,x-1))
        if x<W-1:q.append((y,x+1))
    m=Image.fromarray(((~seen)*255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(1))
    o=im.convert('RGBA');o.putalpha(m);print('bg',bg,'kept',(~seen).mean());return o
if __name__=='__main__':
    o=cutout(sys.argv[1]);o.save(sys.argv[2])
