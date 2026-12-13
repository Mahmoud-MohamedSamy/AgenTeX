// 3193-01 on live: captcha off → guest AI cannot be on; captcha on + guest AI on → captcha off turns guest AI off. Restore baseline access.
const p=P('owner');const o={};const get=async()=>(await p('GET',`/help-centers/${HC}`)).j.data;const base=await get();const B=base.access;
const put=async acc=>{const c=await get();const r=await p('PUT',`/help-centers/${HC}`,{access:{...c.access,...acc},row_version:c.row_version});const a=(await get()).access;return {s:r.s,err:r.s>=300?(r.j?.error?.message+' '+JSON.stringify(r.j?.error?.details||'')).slice(0,250):undefined,captcha:a.guest_captcha,guest_ai:a.guest_ai}};
ledger(`LIVE HC ${HC}: 3193-01 settings rules start (guest_captcha/guest_ai), baseline captcha=${B.guest_captcha} guest_ai=${B.guest_ai}`);
try{
o.step1_captchaOff=await put({guest_captcha:false});
o.step2_guestAiOnWhileCaptchaOff=await put({guest_ai:true});
o.step3_captchaOn_guestAiOn=await put({guest_captcha:true,guest_ai:true});
o.step4_captchaOffAgain=await put({guest_captcha:false});
}finally{o.restore=await put({guest_captcha:B.guest_captcha,guest_ai:B.guest_ai});const f=(await get()).access;o.final={captcha:f.guest_captcha,guest_ai:f.guest_ai,limit:f.guest_ai_daily_limit,same:JSON.stringify(f)===JSON.stringify(B)};
 ledger(`LIVE HC: 3193-01 restored captcha=${f.guest_captcha} guest_ai=${f.guest_ai} access identical to baseline=${o.final.same}`)}
return o;
