cd "$(dirname "$0")"; O=../out
OFF(){ for i in 1 2 3 4 5; do ON=0 WHO=owner bash run9.sh ndc-staging-owner crm cases/rt11/tia-set.js > $O/rt11-off5.log 2>&1; grep -q '"enabled": false' $O/rt11-off5.log && break; sleep 30; done; }
trap OFF EXIT
ON=1 WHO=owner bash run9.sh ndc-staging-owner crm cases/rt11/tia-set.js > $O/rt11-on5.log 2>&1
for i in 1 2 3; do EXTRA=cases/rt11/steplib.js OUTTAG=d1 APPKEY=salesiq bash run9.sh ndc-staging-owner omnichannel cases/rt11/u-d.js > $O/rt11-u-d1.log 2>&1; grep -q "fetch failed" $O/rt11-u-d1.log || break; sleep 20; done
echo DONE
