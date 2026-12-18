import type { Enquiry, DemoSchedule } from '@/types';

export const endpoint = 'http://localhost:5678/webhook/vipe-enquiry-v2';
const demoEndpoint = 'http://localhost:5678/webhook/vipe-demo-v2';
const statusEndpoint = 'http://localhost:5678/webhook/vipe-status-v2';

type AutomationEvent = 'enquiries' | 'demos' | 'status';

const endpoints: Record<AutomationEvent, string> = {
  enquiries: endpoint,
  demos: demoEndpoint,
  status: statusEndpoint,
};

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
    const ev = payload.event as AutomationEvent;
    const student = ev === 'enquiries';
    const headers:Record<string,string>={'Content-Type':'application/json'};
    if(student) headers['X-Vipe-Form']='student-v2';
    else if(ev === 'status') headers['X-Vipe-Form']='admin-v2';
    report(student?'Saved locally. Contacting Google through n8n…':'Contacting n8n…');
    const target = endpoints[ev] ?? demoEndpoint;
    const response=await fetch(target,{method:'POST',headers,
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

export function queueAutomation(event:AutomationEvent,item:Enquiry|DemoSchedule){
  const key=prefix+(event==='status'?'status:':'')+item.id;
  const fields='date' in item
    ? {
        date:item.date,
        time:item.time,
        studentName:item.studentName,
        contact:item.contact,
        counselorName:item.counselorName,
        mode:item.mode,
        meetingLink:item.meetingLink,
        status:item.status,
        createdAt:item.createdAt,
      }
    : event==='status'
      ? {
          status:item.status,
          name:item.name,
          email:item.email,
          contact:item.contact,
          source:item.source,
          counselorName:item.counselorName,
          createdAt:item.createdAt,
        }
      : {name:item.name,email:item.email,contact:item.contact,createdAt:item.createdAt};
  localStorage.setItem(key,JSON.stringify({event,id:item.id,course:item.courseInterest||('stream' in item?item.stream:''),...fields}));
  return deliver(key);
}
export function cancelPending(id:string){
  localStorage.removeItem(prefix+id);
  localStorage.removeItem(prefix+'status:'+id);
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
