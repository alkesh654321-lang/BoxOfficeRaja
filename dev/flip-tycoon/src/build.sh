python3 - <<'PY'
h=open('head.html').read();sp=open('/home/claude/boxofficeraja/studio/splash-template.html').read()
h=h.replace('<body>','<body>\n'+sp,1)
js=open('engine.js').read()+open('art.js').read()+open('ui.js').read()
open('index.html','w').write(h+js+'\n</script>\n</body>\n</html>\n')
PY
