const M=made.orph;const own='97be04b6-0a08-4883-aa51-e1650b11cab7';
if(!made.r3182.ap){const r=await api('crm','POST','/workflow/approval-processes',{moduleId:M,name:'QA RT29 Orphan AP',description:'r29 NDC-3182',executeOnCreate:true,executeOnEdit:false,isActive:true,priority:0,admins:{adminUserIds:[own],adminRoleIds:[],allowEdit:false,editScope:'all_fields'},rules:[{criteria:{kind:'StringMatch',field:'name',operator:'StartsWith',stringValue:'QA RT29'},levels:[{approver:{kind:'users',values:[own]},waitingFieldAccess:{mode:'all',fields:[],resetFields:[]}}]}]});
log('ap',E(r).slice(0,600));if(r.s<300){made.r3182.ap=r.j.data.id;keep();led('CRM ap QA RT29 Orphan AP '+r.j.data.id);}}
log(made.r3182);
