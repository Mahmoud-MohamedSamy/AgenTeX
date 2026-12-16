cd "$(dirname "$0")"; O=../out
OFF(){ for i in 1 2 3 4 5; do ON=0 WHO=owner bash run9.sh ndc-staging-owner crm cases/rt11/tia-set.js > $O/rt11-off8.log 2>&1; grep -q '"enabled": false' $O/rt11-off8.log && break; sleep 30; done; }
trap OFF EXIT
ON=1 WHO=owner bash run9.sh ndc-staging-owner crm cases/rt11/tia-set.js > $O/rt11-on8.log 2>&1
for i in 1 2 3; do EXTRA=cases/rt11/steplib.js OUTTAG=owner-crm STEPSET=owner-crm bash run9.sh ndc-staging-owner crm cases/rt11/u-f.js > $O/rt11-u-owner-crm.log 2>&1; grep -q "fetch failed" $O/rt11-u-owner-crm.log || break; sleep 20; done
X(){ for i in 1 2 3; do EXTRA=cases/rt11/steplib.js OUTTAG=x-$1 APPKEY=$3 bash run9.sh "Mahmoud Mohamed" $2 cases/rt11/u-x.js > $O/rt11-u-x-$1.log 2>&1; grep -q "fetch failed" $O/rt11-u-x-$1.log || break; sleep 20; done; }
X crm crm
X desk desk
X omni omnichannel salesiq
echo DONE
