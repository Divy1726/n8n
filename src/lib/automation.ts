import type { Enquiry, DemoSchedule } from '@/types';

export const endpoint = 'http://localhost:5678/webhook/vipe-enquiry-v2';
const demoEndpoint = 'http://localhost:5678/webhook/vipe-demo-v2';
const prefix = 'vipe:v2:pending:';
export const notice = 'vipe:delivery';
const busy = new Set<string>();
const pendingKeys = () => Object.keys(localStorage).filter(key=>key.startsWith(prefix));

function report(message:string){
  window.dispatchEvent(new CustomEvent(notice,{detail:{message,pending:pendingKeys().length}}));
}

async function send(key:string){
  const body=localStorage.getItem(key);
  if(!body) return;
  try{
    const payload=JSON.parse(body);
    const student=payload.event==='enquiries';
    const headers:Record<string,string>={'Content-Type':'application/json'};
    if(student) headers['X-Vipe-Form']='student-v2';
    report(student?'Saved locally. Contacting Google through n8n…':'Contacting n8n…');
    const response=await fetch(student?endpoint:demoEndpoint,{method:'POST',headers,
      body,signal:AbortSignal.timeout(60000),credentials:'omit',redirect:'error'});
    if(!response.ok) throw Error();
    const reply=await response.json();
    if(reply.id!==payload.id || typeof reply.message!=='string') throw Error();
    if(reply.review===true){report('Delivery needs review. Check the sheet and Gmail Sent.');return;}
    if(reply.ok!==true) throw Error();
    localStorage.removeItem(key);
    report('n8n · '+reply.message);
  }catch{
    report('Saved locally. Delivery unconfirmed. Check n8n and retry.');
  }
}

async function deliver(key:string){
  if(busy.has(key)) return;
  busy.add(key);
  try{
    if(navigator.locks) await navigator.locks.request('vipe-v2',()=>send(key));
    else await send(key);
  }finally{busy.delete(key);}
}

export function queueAutomation(event:'enquiries'|'demos',item:Enquiry|DemoSchedule){
  const key=prefix+item.id;
  const fields='date' in item ? {date:item.date,time:item.time} :
    {name:item.name,email:item.email,contact:item.contact,createdAt:item.createdAt};
  localStorage.setItem(key,JSON.stringify({event,id:item.id,course:item.courseInterest,...fields}));
  return deliver(key);
}
export function cancelPending(id:string){
  localStorage.removeItem(prefix+id);
  report('Pending retries cancelled. Check Google separately for any completed delivery.');
}
export async function retryPending(){
  const keys=pendingKeys();
  if(!keys.length) report('No pending events.');
  for(const key of keys) await deliver(key);
}
export function checkPending(){
  if(pendingKeys().length) report('Local events waiting for n8n.');
}
