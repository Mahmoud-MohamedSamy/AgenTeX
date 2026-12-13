(async()=>{const {A,M,S,ids,ST,save,rec,led,X,SM,mkGroup,mkLead,getLead,LEADS,waitFor,arr,err,sleep}=require('./lib2.js');const g=ST.gP2;
// email dispatch recheck

let r=await A('POST','/workflow/assignment-rules',{moduleId:LEADS,layoutId:null,name:'QA SR AR group RR',description:'QA SR',priority:10,allowedChannels:['Api'],fallback:{kind:'DefaultUser',userId:ids.owner,poolCriteria:null},
 entries:[{condition:SM('first_name','StartsWith','QA SR AR'),target:{kind:'Category',members:[{userId:g,order:0,kind:'UserGroup'}],poolCriteria:null,fieldApiName:null},availability:{requireOnline:false,requireOnShift:false},followUpTask:null}],isActive:false});
const aid=r.j&&r.j.data&&r.j.data.id;rec('AR1 create assignment rule with group round robin',aid?'Pass':'Fail',r.s+' '+err(r).slice(0,300));if(aid){ST.ar1=aid;save();led('- assignment rule '+aid);}
if(aid){const d=(await A('GET','/workflow/assignment-rules/'+aid)).j.data;const ac=await A('PATCH','/workflow/assignment-rules/'+aid,{...d,isActive:true});rec('AR1c activate','info',ac.s+' '+err(ac));rec('AR1b stored target','info',X(JSON.stringify(d.entries[0].target)));}
const owners=[];for(let i=1;i<=4;i++){const c=await mkLead(A,'QA SR AR '+i,{},'api');await sleep(1500);const o=await waitFor(async()=>{const l=await getLead(A,c.id);const ow=l.owner&&(l.owner.id||l.owner);return ow&&ow!==ids.owner?ow:null;},20,2000);const l=await getLead(A,c.id);owners.push(o||JSON.stringify(l.owner));}
const nm=o=>o===ids.m1515?'M':o===ids.samy?'S':o===ids.owner?'owner':String(o).slice(0,40);
rec('AR2 API-created records go round robin through group members',new Set(owners.map(nm)).size===2&&owners.every(o=>o===ids.m1515||o===ids.samy)?'Pass':'Fail',owners.map(nm).join(','));
const u=await A('GET','/iam/groups/'+g+'/usages');rec('AR3 usages lists assignment rule',/QA SR AR group RR/.test(u.t)?'Pass':'Fail',X(JSON.stringify((u.j.data.usages||[]).map(x=>x.type+':'+x.name+':'+x.blocking))));
// review process
r=await A('POST','/workflow/review-processes',{moduleId:LEADS,layoutId:null,name:'QA SR RP group',description:null,criteria:SM('first_name','StartsWith','QA SR RP'),channels:['manual','api'],isActive:true,
 fields:[{fieldApiName:'single_line_3_9',datatypeKey:'single_line',subformFieldPath:null,label:'x'}],rules:[{name:'Rule 1',criteria:null,reviewers:[{kind:'user_group',values:[g]}],strategy:'broadcast',isFallback:true}],
 notifications:{onSubmission:false,onReviewCompletion:false,onRejection:false},sla:null,retentionDays:90,notifyOnAutoDelete:false,adminUserIds:[ids.owner],allowAdminEdit:false,webhookUrl:null,rejectionReasons:[],eventFunctions:[]});
const rid=r.j&&r.j.data&&r.j.data.id;rec('RP1 create review process with group reviewers',rid?'Pass':'Fail',r.s+' '+err(r).slice(0,400));if(rid){ST.rp1=rid;save();led('- review process '+rid);}
if(rid){const c=await mkLead(A,'QA SR RP 1');await sleep(5000);const h=await A('GET','/workflow/reviews/records/'+LEADS+'/'+c.id+'/history');rec('RP2 record enters review','info',h.s+' '+X(h.t).slice(0,500));
 for(const [l,cl] of [['M',M],['S',S]]){const q=await cl('GET','/workflow/reviews/me');rec('RP3 in '+l+"'s review queue",q.s===200&&q.t.includes(c.id)?'Pass':(q.s===403?'Blocked':'Fail'),q.s+' '+err(q).slice(0,150));}
 const u2=await A('GET','/iam/groups/'+g+'/usages');rec('RP4 usages lists review process',/QA SR RP group/.test(u2.t)?'Pass':'Fail',X(JSON.stringify((u2.j.data.usages||[]).map(x=>x.type+':'+x.name+':'+x.blocking))));}
})().catch(e=>console.error('ERR',e.stack));
