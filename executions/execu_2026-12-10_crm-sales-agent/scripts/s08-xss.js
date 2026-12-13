let dialog=null;page.on('dialog',d=>{dialog=d.message();d.dismiss();});
await go('/sales-agent?tab=settings'); await page.getByRole('button',{name:'Edit settings'}).waitFor({timeout:150000}); await sleep(4000);
await shot('m01-xss-settings',{fullPage:true}); const t=await text(); log('dialog='+dialog); log((t.match(/.{0,30}(onerror|<script|alert\().{0,40}/g)||[]).slice(0,4)); log('img tags with x src: '+await page.locator('img[src="x"]').count());
