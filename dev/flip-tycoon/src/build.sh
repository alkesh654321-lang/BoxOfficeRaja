python3 - <<'PY'
h=open('head.html').read();sp=open('/home/claude/boxofficeraja/studio/splash-template.html').read()
h=h.replace('<body>','<body>\n'+sp,1)
js=''.join(open(f).read() for f in ['engine.js','world.js','build.js','deals.js','ai.js','v23.js','lmk.js','agents.js','buyers.js','devsale.js','ux.js','clock.js','league.js','away.js','takeover.js','deeds.js','art.js','ui.js','city.js'])
open('index.html','w').write(h+js+'\n</script>\n</body>\n</html>\n')
PY
