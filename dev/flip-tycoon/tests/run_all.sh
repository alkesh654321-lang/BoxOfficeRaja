# Runs the regression suite against ../index.html. Prints one line per test.
cd "$(dirname "$0")"
for t in home hq eco areas acts mind chat sigx smoke plan sigv2 boot mig nw3 ds deals2 pr lm arcs away rent tko pf dd cities emp c3 c3tap c3day; do
  out=$(timeout 500 python3 $t.py 2>&1 | grep -v "agent-proxy\|fonts.googleapis\|If a host\|Allowed domains\|Use the Read\|^- \|^$")
  bad=$(echo "$out" | grep -E "Traceback|Error:|FAIL|THROW|errs \[[^]]" | grep -v "errs \[\]" | grep -v "ERR_TUNNEL_CONNECTION_FAILED" | head -1)
  [ -z "$bad" ] && echo "PASS $t" || echo "FAIL $t: $bad"
done
