cd "$(dirname "$0")"; O=../out
R(){ for i in 1 2 3; do EXTRA=cases/rt11/steplib.js OUTTAG=$1 ONLY="$5" bash run9.sh "$2" $3 $4 > $O/rt11-u-$1.log 2>&1; grep -q "fetch failed" $O/rt11-u-$1.log || break; sleep 20; done; }
OFF(){ for i in 1 2 3 4 5; do ON=0 WHO=owner bash run9.sh ndc-staging-owner crm cases/rt11/tia-set.js > $O/rt11-off4.log 2>&1; grep -q '"enabled": false' $O/rt11-off4.log && break; sleep 30; done; }
trap OFF EXIT
ON=1 WHO=owner bash run9.sh ndc-staging-owner crm cases/rt11/tia-set.js > $O/rt11-on4.log 2>&1
R a "Mahmoud Mohamed" crm cases/rt11/u-a.js
R b2 "Mahmoud TAVI" desk cases/rt11/u-b.js "b-rep|b-dash-(new|edit|del)"
R b3 "Dev Team 2" desk cases/rt11/u-b.js "b-user|b-bh-chg|b-tpl"
R c "QA Team 1" desk cases/rt11/u-c.js
R d1 ndc-staging-owner salesiq cases/rt11/u-d.js
R e2b "Customer Experience Specialists 2" desk cases/rt11/u-e.js
echo DONE
