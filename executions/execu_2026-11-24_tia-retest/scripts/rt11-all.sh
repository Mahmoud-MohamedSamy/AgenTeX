cd "$(dirname "$0")"; O=../out
ON=1 WHO=owner bash run9.sh ndc-staging-owner crm cases/rt11/tia-set.js > $O/rt11-on.log 2>&1
WHO=owner bash run9.sh ndc-staging-owner crm cases/rt11/crm.js > $O/rt11-crm.log 2>&1
WHO=owner bash run9.sh ndc-staging-owner crm cases/rt11/hist.js > $O/rt11-hist-crm.log 2>&1
WHO=owner bash run9.sh ndc-staging-owner desk cases/rt11/desk.js > $O/rt11-desk.log 2>&1
WHO=owner bash run9.sh ndc-staging-owner desk cases/rt11/hist.js > $O/rt11-hist-desk.log 2>&1
ON=0 WHO=owner bash run9.sh ndc-staging-owner crm cases/rt11/tia-set.js > $O/rt11-off.log 2>&1
echo DONE; cat $O/rt11-on.log | tail -c 800; cat $O/rt11-off.log | tail -c 800
