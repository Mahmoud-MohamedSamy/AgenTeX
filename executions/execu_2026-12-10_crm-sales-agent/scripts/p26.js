const x=require('./sa.js');(async()=>{const pp=await x.own('GET','/iam/profiles/'+x.st.saProfile+'/permissions?app_key=crm');console.log('perms after remove',pp.s,JSON.stringify(pp.j?.data));})();
