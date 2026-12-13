const r={};await go('/login');await sleep(5000);
if(/login/.test(page.url())){const rows=fs.readFileSync('D:/Software Testing/Automation/Agentex Installation/Agentex Installation/docs/Credentials/TAVI Desk Credentials.csv','utf8').split(String.fromCharCode(10)).map(x=>x.trim()).slice(1).filter(Boolean).map(l=>l.split(','));const x=rows.find(z=>z[0]==='ndc-staging-owner');
 await page.locator('input').first().click();await page.locator('input').first().fill(x[1].trim());await page.locator('input[type=password]').fill(x.slice(2).join(',').trim());await sleep(500);await page.getByRole('button',{name:/^Sign in$/}).click();
 for(let i=0;i<40;i++){await sleep(2000);if(!/login/.test(page.url()))break}r.after=page.url();const t=await text();r.err=(t.match(/(invalid|incorrect|too many|limit|error|not)[^\n]{0,80}/i)||[''])[0];
 if(/select|organi[sz]ation|workspace/i.test(t)&&/login|select/.test(page.url())){r.org=t.slice(0,300).replace(/\n/g,' | ')}}
await shot('A/_login-state');return r;
