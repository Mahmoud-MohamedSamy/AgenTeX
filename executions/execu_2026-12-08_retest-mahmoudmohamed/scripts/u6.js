const {open,SS}=require('./uihelp');
(async()=>{const {b,p}=await open('ndc-staging-owner');await p.goto('https://staging-desk.taviportal.com/hq?q=secret123#partX',{waitUntil:'domcontentloaded',timeout:90000});await p.waitForTimeout(10000);
await p.screenshot({path:SS+'dbg-desk.png'});console.log(p.url(),await p.$$eval('button[aria-label*=elp i]',e=>e.map(x=>x.getAttribute('aria-label')+' '+x.getAttribute('aria-haspopup')+' disabled='+x.disabled)));await require('./uihelp').saveState(p.context());await b.close()})();
