const fs=require('fs');let s=fs.readFileSync('u17.js','utf8');
const line="await page.route(u=>['crm-tags.json','crm-reviews.json','crm-approvals.json'].some(n=>u.pathname.endsWith('/'+n)),async r=>{out.held=(out.held||0)+1;await new Promise(x=>setTimeout(x,20000));try{await r.continue();}catch(e){}});";
s=s.split('\n').map(l=>l.startsWith('await page.route(')?line:l).join('\n');fs.writeFileSync('u17.js',s);
