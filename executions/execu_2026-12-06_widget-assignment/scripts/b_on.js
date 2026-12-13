eval(fs.readFileSync(RUN+'/scripts/b-lib.js','utf8'));const o={};for(const n of OPN)o['set_'+n]=await setAvail(n,'online');await sleep(15000);o.state=await opState();return o;
