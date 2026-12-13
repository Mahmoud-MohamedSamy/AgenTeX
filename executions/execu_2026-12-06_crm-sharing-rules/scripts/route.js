const fs=require('fs');const CH='C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b64959f7-e542-44d5-8ad4-b64c13b880fd/scratchpad/crm/gsr1202/chunks/';
const map={'index-CukL_BZn.js':'index.js','src-Cc2BqEi2.js':'src-groups.js','DataSharingSettingsPage-HeEAaCtS.js':'DataSharingSettingsPage-HeEAaCtS.js'};
module.exports=async(ctx,log)=>{await ctx.route('**/assets/*.js',async route=>{const n=route.request().url().split('/').pop().split('?')[0];const f=map[n]?CH+map[n]:null;if(f&&fs.existsSync(f)){return route.fulfill({status:200,contentType:'application/javascript',body:fs.readFileSync(f)});}
 // cache other chunks locally after first fetch
 const c='C:/Users/Dell/AppData/Local/Temp/claude/f6c7cad13fb47571/b64959f7-e542-44d5-8ad4-b64c13b880fd/scratchpad/crm/gsr1202/cache/'+n;if(fs.existsSync(c))return route.fulfill({status:200,contentType:'application/javascript',body:fs.readFileSync(c)});
 try{const r=await route.fetch({timeout:240000});const b=await r.body();if(r.status()===200){fs.mkdirSync(c.replace(/[^/]*$/,''),{recursive:true});fs.writeFileSync(c,b);}return route.fulfill({response:r,body:b});}catch(e){return route.abort();}});};
