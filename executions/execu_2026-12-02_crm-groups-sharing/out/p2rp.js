(async()=>{const {A,M,S,ids,ST,save,rec,led,X,SM,vals,LEADS,waitFor,arr,err,sleep}=require('./lib2.js');const g=ST.gP2;
const lays=arr((await A('GET','/modules/'+LEADS+'/layouts')).j.data);const used=['bf971461','6261fa51','114a5fb6','563411f4'];
const free=lays.filter(l=>!used.some(u=>l.id.startsWith(u)));console.log('layouts',lays.length,'free',free.map(l=>l.name+' '+l.id.slice(0,8)).join(', '));
let rid=null,lay=null;for(const l of free){const r=await A('POST','/workflow/review-processes',{moduleId:LEADS,layoutId:l.id,name:'QA SR RP group',description:null,criteria:SM('first_name','StartsWith','QA SR RP'),channels:['manual','api'],isActive:true,
 fields:[{fieldApiName:'single_line_3_9',datatypeKey:'single_line',subformFieldPath:null,label:'x'}],rules:[{name:'Rule 1',criteria:null,reviewers:[{kind:'user_group',values:[g]}],strategy:'broadcast',isFallback:true}],
 notifications:{onSubmission:false,onReviewCompletion:false,onRejection:false},sla:null,retentionDays:90,notifyOnAutoDelete:false,adminUserIds:[ids.owner],allowAdminEdit:false,webhookUrl:null,rejectionReasons:[],eventFunctions:[]});
 if(r.j&&r.j.data&&r.j.data.id){rid=r.j.data.id;lay=l.id;break;}console.log('try',l.name,r.s,err(r).slice(0,200));}
rec('RP1 create review process with group reviewers',rid?'Pass':'Fail',rid?'layout '+lay.slice(0,8):'no free layout');if(!rid)return;ST.rp1=rid;save();led('- review process '+rid);
const d=(await A('GET','/workflow/review-processes/'+rid)).j.data;rec('RP1b stored reviewers','info',X(JSON.stringify(d.rules[0].reviewers)));
const r=await A('POST','/modules/'+LEADS+'/records',{layout_id:lay,source:'api',data:vals({first_name:'QA SR RP 1',last_name:'Reg',single_line_3_9:'x'})});const id=r.j&&r.j.data&&r.j.data.id;if(id){ST.leads['QA SR RP 1']=id;save();led('- lead QA SR RP 1 '+id);}
rec('RP2 record created','info',r.s+' '+err(r).slice(0,200));await sleep(6000);
const h=await A('GET','/workflow/reviews/records/'+LEADS+'/'+id+'/history');rec('RP2b record enters review',/pending|in_review|submitted/i.test(h.t)?'Pass':'Fail',h.s+' '+X(h.t).slice(0,400));
for(const [l,cl] of [['M',M],['S',S],['owner',A]]){const q=await cl('GET','/workflow/reviews/me');rec('RP3 review queue: '+l,q.s===200?(q.t.includes(id)?(l==='owner'?'Info':'Pass'):(l==='owner'?'Pass':'Fail')):'Blocked',q.s+' has='+q.t.includes(id)+' '+err(q).slice(0,120));}
const u=await A('GET','/iam/groups/'+g+'/usages');rec('RP4 usages lists review process',/QA SR RP group/.test(u.t)?'Pass':'Fail',X(JSON.stringify((u.j.data.usages||[]).map(x=>x.type+':'+x.name+':'+x.blocking))));
const dd=await A('DELETE','/iam/groups/'+g);rec('RP5 delete group used by 4 kinds refused',dd.s===409?'Pass':'Fail',dd.s+' '+err(dd).slice(0,120));
})().catch(e=>console.error('ERR',e.stack));
