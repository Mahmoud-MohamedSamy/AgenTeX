cd "$(dirname "$0")"; O=../out; R(){ EXTRA=cases/rt11/steplib.js OUTTAG=$1 WHO="$2" bash run9.sh "$2" $3 $4 > $O/rt11-u-$1.log 2>&1; }
ON=1 WHO=owner bash run9.sh ndc-staging-owner crm cases/rt11/tia-set.js > $O/rt11-on2.log 2>&1
R a "Mahmoud Mohamed" crm cases/rt11/u-a.js
R b ndc-staging-owner crm cases/rt11/u-b.js
R c "QA Team 1" desk cases/rt11/u-c.js
R d1 ndc-staging-owner salesiq cases/rt11/u-d.js
R d2 ndc-staging-owner analytics cases/rt11/u-d.js
R e1 "Test User 1" crm cases/rt11/u-e.js
R e2 "Customer Experience Specialists 1" desk cases/rt11/u-e.js
ON=0 WHO=owner bash run9.sh ndc-staging-owner crm cases/rt11/tia-set.js > $O/rt11-off2.log 2>&1
echo DONE; tail -c 300 $O/rt11-on2.log; tail -c 300 $O/rt11-off2.log; for f in a b c d1 d2 e1 e2; do echo "== $f"; tail -c 1500 $O/rt11-u-$f.log; done
