const s=S('ndc-staging-owner'),p=P('owner');const o={};const l=(await p('GET','/desk/departments/becb205b-e6be-4229-8575-a6c8a4fbd49c')).j.data;o.liveChatChannel=l.channels.find(c=>c.channel_type==='chat');
const q=(await s('GET','/desk/departments/1c06bdfa-f06a-46f1-9d97-41c2cfa3467b')).j.data;const me=(await s('GET','/iam/me')).j?.data;o.qaKeys=Object.keys(q).join(',');o.meId=!!(me?.id||me?.user?.id);
return o;
