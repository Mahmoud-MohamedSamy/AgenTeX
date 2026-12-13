eval(fs.readFileSync(path.join(RUN,'scripts/la-lib.js'),'utf8'));const o={};
const w=(await O('GET',`/help-centers/${HCW}/widgets/${WID}`)).j?.data;const ww=w?.widget||w;
const pick=(x,re)=>Object.fromEntries(Object.entries(x||{}).filter(([k])=>re.test(k)));
o.widgetKeys=Object.keys(ww||{});o.widgetGuidedAi=JSON.stringify(pick(ww,/guid|ai|assist|module|depart|capab|setting|feature/i)).slice(0,1500);
const hc=(await O('GET',`/help-centers/${HCW}`)).j?.data;const h=hc?.help_center||hc;o.hcAccess=JSON.stringify(h?.access||pick(h,/access|guid|ai/i)).slice(0,800);
o.trees=arr((await O('GET',`/desk/help-center/guided/trees?help_center_id=${HCW}`)).j?.data).map(t=>t.id+' w='+(t.widget_id||'null')+' rev='+t.revision+' chg='+t.has_changes+' pub='+(t.published_at||t.is_published));
o.rulesDirect=(await allRules('direct')).filter(r=>/QA HWA/.test(r.name)).map(r=>r.name);
o.ids=Object.keys(IDS);
return o;
