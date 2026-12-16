cd "$(dirname "$0")"; O=../out
OFF(){ for i in 1 2 3 4 5; do ON=0 WHO=owner bash run9.sh ndc-staging-owner crm cases/rt11/tia-set.js > $O/rt11-off6.log 2>&1; grep -q '"enabled": false' $O/rt11-off6.log && break; sleep 30; done; }
trap OFF EXIT
ON=1 WHO=owner bash run9.sh ndc-staging-owner crm cases/rt11/tia-set.js > $O/rt11-on6.log 2>&1
for i in 1 2 3; do EXTRA=cases/rt11/steplib.js OUTTAG=b4 ONLY="b-rep|b-dash-(new|edit|sum|del)" bash run9.sh "Mahmoud Mohamed" crm cases/rt11/u-b.js > $O/rt11-u-b4.log 2>&1; grep -q "fetch failed" $O/rt11-u-b4.log || break; sleep 20; done
echo DONE
