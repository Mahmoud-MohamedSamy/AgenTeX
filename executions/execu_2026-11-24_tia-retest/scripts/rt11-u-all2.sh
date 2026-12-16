cd "$(dirname "$0")"; O=../out; R(){ EXTRA=cases/rt11/steplib.js OUTTAG=$1 ONLY="$5" bash run9.sh "$2" $3 $4 > $O/rt11-u-$1.log 2>&1; }
ON=1 WHO=owner bash run9.sh ndc-staging-owner crm cases/rt11/tia-set.js > $O/rt11-on3.log 2>&1
R a "Mahmoud Mohamed" crm cases/rt11/u-a.js
R e3 "Mahmoud Mohamed" crm cases/rt11/u-e.js
R b ndc-staging-owner crm cases/rt11/u-b.js "b-dash-sum|b-dep|b-conv|b-perm|b-prof|b-bh$|b-company|b-audit|b-team"
R b2 "Mahmoud TAVI" desk cases/rt11/u-b.js "b-rep|b-dash-(new|edit|del)"
R b3 "Dev Team 2" desk cases/rt11/u-b.js "b-user|b-bh-chg|b-tpl"
R c "QA Team 1" desk cases/rt11/u-c.js
R d1 ndc-staging-owner salesiq cases/rt11/u-d.js
R e2b "Customer Experience Specialists 2" desk cases/rt11/u-e.js
ON=0 WHO=owner bash run9.sh ndc-staging-owner crm cases/rt11/tia-set.js > $O/rt11-off3.log 2>&1
echo DONE; tail -c 250 $O/rt11-on3.log; tail -c 250 $O/rt11-off3.log
