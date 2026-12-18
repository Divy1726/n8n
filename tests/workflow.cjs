const assert=require('node:assert/strict');
const flow=require('../n8n/vipe.json');
const names=Object.fromEntries(flow.nodes.map(n=>[n.name,n]));
const input=json=>({first:()=>({json}),all:()=>[{json}]});
function run(name,value,live=false){
  const code=names[name].parameters.jsCode.replace('YOUR_SHEET_ID','x'.repeat(32)).replace('YOUR_OWN_EMAIL','me@example.com').replace('const live = false;', 'const live = '+live+';');
  return Function('$input','$',code)(input(value),()=>input(config))[0].json;
}
let config;
const headers={origin:'http://localhost:3000','x-vipe-form':'student-v2'};
const body={event:'enquiries',id:'enquiry-'+crypto.randomUUID(),name:'Ash & Jo',contact:'+919999999999',email:'student@example.com',course:'Web Dev',createdAt:'2026-12-17T10:00:00Z'};
const setup='Setup and validate';
config=run(setup,{headers,body});
assert.equal(config.to,'me@example.com');
assert.equal(config.row.FollowUpUTC,'2026-12-18T10:00:00.000Z');
for(const bad of [{name:'=1+2'},{email:'bad@example.com,other@example.com'},{contact:'hello'},{course:'Other'}]){
  assert.throws(()=>run(setup,{headers,body:{...body,...bad}}));
}
assert.throws(()=>run(setup,{headers:{},body}));
assert.match(run('Compose confirmation',{}).html,/Ash &amp; Jo/);
assert.equal(run('Check prior send',{}).send,true);
for(const status of ['SENDING','SENT','RETRY']){
 const result=run('Check prior send',{...config.row,MailStatus:status});
 assert.equal(result.send,status==='RETRY');
 assert.equal(result.sent,status==='SENT');
 if(!result.send) assert.equal(run('Already processed or review',result).ok,result.sent);
}
assert.equal(run('Check prior send',{...config.row,MailStatus:'RETRY',Email:'other@example.com'}).send,false);
assert.throws(()=>run('Capture receipt',{}));
assert.equal(run('Capture receipt',{id:'receipt'}).row.MailStatus,'SENT');
config=run(setup,{headers,body},true);
assert.equal(run('Compose confirmation',{}).to,body.email);
assert.equal(run('Confirmation',{}).ok,true);
console.log('Workflow validation, test/live routing, retry and receipt checks passed. No external calls.');
