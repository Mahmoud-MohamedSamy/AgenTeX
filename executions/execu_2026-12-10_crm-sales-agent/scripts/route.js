// serve /assets/*.js from a local cache (staging serves bundles slowly)
const fs=require('fs');const C='C:/Users/Dell/AppData/Local/Temp/claude/s/680718524048/scratchpad/crm/salesagent1210/bundle/';
module.exports=async(ctx)=>{await ctx.route('**/assets/*.js',async route=>{const n=route.request().url().split('/').pop().split('?')[0];const f=C+n;
 if(fs.existsSync(f)&&fs.statSync(f).size>0)return route.fulfill({status:200,contentType:'application/javascript',body:fs.readFileSync(f)});
 try{const r=await route.fetch({timeout:240000});const b=await r.body();if(r.status()===200)fs.writeFileSync(f,b);return route.fulfill({response:r,body:b});}catch(e){return route.abort();}});};
