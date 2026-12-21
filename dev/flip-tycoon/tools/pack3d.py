# Packs Kenney CC0 GLB models into a compact JS asset file for the 3D city.
import json,struct,base64,glob,os,sys
import numpy as np
SRC=sys.argv[1];OUT=sys.argv[2]
CT={5126:np.float32,5123:np.uint16,5125:np.uint32,5121:np.uint8}
NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}
def acc(j,bin_,i):
  a=j['accessors'][i];bv=j['bufferViews'][a['bufferView']];dt=CT[a['componentType']];n=NC[a['type']]
  off=bv.get('byteOffset',0)+a.get('byteOffset',0);st=bv.get('byteStride')
  if st and st!=n*np.dtype(dt).itemsize:
    raw=np.frombuffer(bin_,np.uint8,a['count']*st,off).reshape(a['count'],st)[:,:n*np.dtype(dt).itemsize].copy()
    return raw.view(dt).reshape(a['count'],n)
  return np.frombuffer(bin_,dt,a['count']*n,off).reshape(a['count'],n)
b64=lambda a:base64.b64encode(a.tobytes()).decode()
out={'tex':{},'m':{}}
for kit,folder in [('com','com'),('sub','sub'),('road','road')]:
  out['tex'][kit]='data:image/png;base64,'+base64.b64encode(open(f'{SRC}/tex_{ {"com":"commercial","sub":"suburban","road":"roads"}[kit]}/colormap.png','rb').read()).decode()
  for f in sorted(glob.glob(f'{SRC}/{folder}/*.glb')):
    b=open(f,'rb').read();l=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+l]);o=20+l
    bl=struct.unpack('<I',b[o:o+4])[0];bin_=b[o+8:o+8+bl]
    pr=j['meshes'][0]['primitives'][0];at=pr['attributes']
    P=acc(j,bin_,at['POSITION']).astype(np.float64);N=acc(j,bin_,at['NORMAL']);U=acc(j,bin_,at['TEXCOORD_0']).astype(np.float64);I=acc(j,bin_,pr['indices']).ravel()
    nd=j['nodes'][0]
    if 'scale' in nd: P*=nd['scale']
    mn,mx=P.min(0),P.max(0);sz=np.maximum(mx-mn,1e-6)
    q=np.round((P-mn)/sz*65535-32768).astype(np.int16)
    nq=np.clip(np.round(N*127),-127,127).astype(np.int8)
    umn,umx=U.min(0),U.max(0);usz=np.maximum(umx-umn,1e-6)
    uq=np.round((U-umn)/usz*65535).astype(np.uint16)
    Iq=I.astype(np.uint16 if len(P)<65536 else np.uint32)
    name=os.path.basename(f)[:-4]
    out['m'][kit+'/'+name]={'k':kit,'mn':[round(x,5) for x in mn],'sz':[round(x,5) for x in sz],'umn':[float(x) for x in umn],'usz':[float(x) for x in usz],'p':b64(q),'n':b64(nq),'u':b64(uq),'i':b64(Iq),'i32':int(Iq.dtype==np.uint32)}
js='/* 3D city art: Kenney City Kits (www.kenney.nl), CC0 1.0 public domain. */\nconst C3A='+json.dumps(out,separators=(',',':'))+';\n'
open(OUT,'w').write(js);print(len(out['m']),'models',len(js)//1024,'KB')
for k,v in list(out['m'].items())[:3]:print(k,v['sz'])
