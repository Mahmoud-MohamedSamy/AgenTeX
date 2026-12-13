// one careful form sign-in; logs only statuses
const fs=require('fs'),path=require('path');const P=path.resolve(process.cwd(),'../../..');
const rows=fs.readFileSync(path.join(P,'docs/Credentials/TAVI Desk Credentials.csv'),'utf8').split(/\r?\n/).slice(1).filter(Boolean).map(l=>l.split(','));
const r=rows.find(x=>x[0]==='ndc-staging-owner');
await ctx.clearCookies();
page.on('response',x=>{if(/iam\/auth/.test(x.url()))log('auth '+x.request().method()+' '+x.url().replace(/^.*\/api\/v1/,'')+' '+x.status());});
await page.goto(H+'/login',{waitUntil:'domcontentloaded'});
await page.locator('input[type=password]').waitFor({timeout:120000});await sleep(1500);
await page.locator('input[type=email], input[name=email]').first().fill(r[1].trim());
await page.locator('input[type=password]').first().fill(r.slice(2).join(',').trim());
await sleep(500);await page.locator('button[type=submit]').first().click();
await sleep(12000);log('url '+new URL(page.url()).pathname);await shot('s00-after-signin');log((await text()).slice(0,400));
