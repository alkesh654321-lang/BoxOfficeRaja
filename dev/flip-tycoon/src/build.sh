# C3D=0 sh build.sh  -> builds without the 3D city (instant undo of v3.1)
C3D=${C3D:-1} python3 - <<'PY'
import os
c3=os.environ.get('C3D','1')=='1'
h=open('head.html').read();sp=open('/home/claude/boxofficeraja/studio/splash-template.html').read()
h=h.replace('<body>','<body>\n'+sp,1)
files=['engine.js','world.js','build.js','deals.js','ai.js','v23.js','lmk.js','agents.js','buyers.js','devsale.js','ux.js','clock.js','league.js','away.js','takeover.js','deeds.js','art.js','ui.js','cities.js','empire.js']+(['c3assets.js','city3d.js'] if c3 else [])+['city.js']
js=''.join(open(f).read() for f in files)
tail='\n</script>\n'
if c3: tail+='<script type="text/plain" id="three-src">\n'+open('three.classic.js').read()+'\n</script>\n'
open('index.html','w').write(h+js+tail+'</body>\n</html>\n')
PY
