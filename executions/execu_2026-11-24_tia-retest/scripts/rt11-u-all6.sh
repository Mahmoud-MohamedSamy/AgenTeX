cd "$(dirname "$0")"; O=../out
OFF(){ for i in 1 2 3 4 5; do ON=0 WHO=owner bash run9.sh ndc-staging-owner crm cases/rt11/tia-set.js > $O/rt11-off7.log 2>&1; grep -q '"enabled": false' $O/rt11-off7.log && break; sleep 30; done; }
trap OFF EXIT
ON=1 WHO=owner bash run9.sh ndc-staging-owner crm cases/rt11/tia-set.js > $O/rt11-on7.log 2>&1
R(){ for i in 1 2 3; do EXTRA=cases/rt11/steplib.js OUTTAG=$1 STEPSET=$1 APPKEY=$4 bash run9.sh "$2" $3 cases/rt11/u-f.js > $O/rt11-u-$1.log 2>&1; grep -q "fetch failed" $O/rt11-u-$1.log || break; sleep 20; done; }
R owner-crm ndc-staging-owner crm
R owner-omni ndc-staging-owner omnichannel salesiq
R mgr-crm mahmoud.mahamed1515 crm
echo DONE
