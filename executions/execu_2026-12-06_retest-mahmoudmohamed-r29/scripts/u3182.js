const R=made.r3182;const ID='9f2f9c08-ea86-4c85-ba60-f259c5ca0669';
const pages=[['wf-list','/settings/automation/workflow-rules'],['ar-list','/settings/automation/assignment-rules'],['act-list','/settings/automation/actions'],['ap-list','/settings/process-management/approval-processes'],['rp-list','/settings/process-management/review-processes'],
['wf-item','/settings/automation/workflow-rules/'+R.wf],['ar-item','/settings/automation/assignment-rules/'+R.ar],['act-item','/settings/automation/actions/'+R.act],['ap-item','/settings/process-management/approval-processes/'+R.ap],['rp-item','/settings/process-management/review-processes/'+R.rp]];
const res={};
for(const[n,u]of pages){await page.goto(H+u);await sleep(7000);const t=await text();const i=Math.max(t.indexOf('QA RT29 Orphan'),0);
 res[n]={url:page.url().replace(H,''),hasId:t.includes(ID)||t.includes('9f2f9c08'),deleted:/deleted module/i.test(t),snip:t.slice(i,i+(n.endsWith('item')?900:200)).replace(/\n+/g,' ⏎ ')};
 log(n,JSON.stringify(res[n]));await shot('3182-'+n,{fullPage:n.endsWith('item')});}
fs.writeFileSync(RUN+'/out/u3182.json',JSON.stringify(res,null,1));
