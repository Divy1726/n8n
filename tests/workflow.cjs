const assert=require('node:assert/strict');
const flow=require('../n8n/vipe.json');
const names=Object.fromEntries(flow.nodes.map(n=>[n.name,n]));
const input=json=>({first:()=>({json}),all:()=>[{json}]});
function run(name,value,live=false,extra={}){
  let code=names[name].parameters.jsCode
    .replaceAll('YOUR_SHEET_ID','x'.repeat(32))
    .replaceAll('YOUR_OWN_EMAIL','me@example.com')
    .replace('const live = false;','const live = '+live+';');
  if(extra.teamWebhookUrl) code=code.replace("const teamWebhookUrl = '';","const teamWebhookUrl = '"+extra.teamWebhookUrl+"';");
  const allItems=Array.isArray(value)?value.map(v=>({json:v})):[{json:value}];
  return Function('$input','$',code)({first:()=>allItems[0],all:()=>allItems},()=>input(config));
}
let config;
const headers={origin:'http://localhost:3000','x-vipe-form':'student-v2'};
const body={event:'enquiries',id:'enquiry-'+crypto.randomUUID(),name:'Ash & Jo',contact:'+919999999999',email:'student@example.com',course:'Web Dev',createdAt:'2026-12-17T10:00:00Z'};
const setup='Setup and validate';
config=run(setup,{headers,body})[0].json;
assert.equal(config.to,'me@example.com');
assert.equal(config.row.FollowUpUTC,'2026-12-18T10:00:00.000Z');
assert.equal(config.row.AssignedTo,'Ashok Ladumor');
assert.equal(config.row.LeadStatus,'New');

// Course-based counselor routing for UI/UX
const uiConfig=run(setup,{headers,body:{...body,id:'enquiry-'+crypto.randomUUID(),course:'UI/UX'}})[0].json;
assert.equal(uiConfig.row.AssignedTo,'Uttam Bhadiyadara');

for(const bad of [{name:'=1+2'},{email:'bad@example.com,other@example.com'},{contact:'hello'},{course:'Other'}]){
  assert.throws(()=>run(setup,{headers,body:{...body,...bad}}));
}
assert.throws(()=>run(setup,{headers:{},body}));
assert.match(run('Compose confirmation',{})[0].json.html,/Ash &amp; Jo/);
assert.match(run('Compose confirmation',{})[0].json.html,/Ashok Ladumor/);
assert.equal(run('Check prior send',{})[0].json.send,true);
for(const status of ['SENDING','SENT','RETRY']){
  const result=run('Check prior send',{...config.row,MailStatus:status})[0].json;
  assert.equal(result.send,status==='RETRY');
  assert.equal(result.sent,status==='SENT');
  if(!result.send) assert.equal(run('Already processed or review',result)[0].json.ok,result.sent);
}
assert.equal(run('Check prior send',{...config.row,MailStatus:'RETRY',Email:'other@example.com'})[0].json.send,false);
assert.throws(()=>run('Capture receipt',{}));
assert.equal(run('Capture receipt',{id:'receipt'})[0].json.row.MailStatus,'SENT');

// Team alert check
assert.equal(run('Prepare team alert',{})[0].json.hasWebhook,false);
config=run(setup,{headers,body},false,{teamWebhookUrl:'https://hooks.example.com/abc'})[0].json;
assert.equal(run('Prepare team alert',{})[0].json.hasWebhook,true);

// Live routing
config=run(setup,{headers,body},true)[0].json;
assert.equal(run('Compose confirmation',{})[0].json.to,body.email);
assert.equal(run('Confirmation',{})[0].json.ok,true);

// Demo booking branch
const demoRes=run('Prepare next steps',{body:{event:'demos',id:'demo-123',course:'Web Dev',date:'2026-12-20',time:'11:00 AM',studentName:'Ash',contact:'+919999999999',counselorName:'Ashok Ladumor'}})[0].json;
assert.equal(demoRes.ok,true);
assert.equal(demoRes.row.DemoID,'demo-123');
assert.throws(()=>run('Prepare next steps',{body:{event:'demos',id:'demo-123',course:'Web Dev'}}));

// 24-hour follow-up filter
const pastIso=new Date(Date.now()-3600000).toISOString();
const futureIso=new Date(Date.now()+3600000).toISOString();
const due=run('Filter due follow-ups',[
  {EnquiryID:'e-1',Student:'Due Test',Email:'s1@example.com',Course:'Web Dev',AssignedTo:'Ashok Ladumor',Mode:'TEST',MailStatus:'SENT',FollowUpUTC:pastIso,FollowUpSent:''},
  {EnquiryID:'e-2',Student:'Already Sent',Email:'s2@example.com',Course:'Web Dev',Mode:'LIVE',MailStatus:'SENT',FollowUpUTC:pastIso,FollowUpSent:'YES'},
  {EnquiryID:'e-3',Student:'Future',Email:'s3@example.com',Course:'Web Dev',Mode:'LIVE',MailStatus:'SENT',FollowUpUTC:futureIso,FollowUpSent:''},
  {EnquiryID:'e-4',Student:'Due Live',Email:'s4@example.com',Course:'UI/UX',Mode:'LIVE',MailStatus:'SENT',FollowUpUTC:pastIso,FollowUpSent:''},
]);
assert.equal(due.length,2);
assert.equal(due[0].json.to,'me@example.com');
assert.equal(due[1].json.to,'s4@example.com');

// Admin status sync validation
const adminHeaders={origin:'http://localhost:3000','x-vipe-form':'admin-v2'};
const syncRes=run('Validate status sync',{headers:adminHeaders,body:{event:'status',id:'enquiry-1',status:'Converted',name:'Ash',course:'Web Dev'}})[0].json;
assert.equal(syncRes.row.LeadStatus,'Converted');
assert.throws(()=>run('Validate status sync',{headers:adminHeaders,body:{event:'status',id:'enquiry-1',status:'InvalidStatus'}}));
assert.throws(()=>run('Validate status sync',{headers:{origin:'http://localhost:3000'},body:{event:'status',id:'enquiry-1',status:'Converted'}}));

console.log('Workflow validation, counselor routing, team alert, demo booking, follow-up filter, and admin status sync checks passed. No external calls.');
