'use client';
import { useState,useEffect } from 'react';
import { notice,checkPending,retryPending } from '@/lib/automation';
export default function AutomationNotice(){
  const [state,set]=useState<{message:string;pending:number}|null>(null);
  useEffect(()=>{
    const update=(e:Event)=>set((e as CustomEvent).detail);
    window.addEventListener(notice,update);
    checkPending();
    return ()=>window.removeEventListener(notice,update);
  },[]);
  if(!state) return null;
  return <aside role="status" style={{position:'fixed',bottom:16,right:16,zIndex:9999,background:'#122343',color:'white',padding:16,borderRadius:12,maxWidth:'min(360px,90vw)',boxShadow:'0 6px 22px #0003'}}>
    {state.message}
    <div style={{display:'flex',gap:12,marginTop:8}}>
      {state.pending>0 && <button style={{color:'#a1eaff'}} onClick={retryPending}>Retry ({state.pending})</button>}
      <button style={{color:'white'}} onClick={()=>set(null)}>Dismiss</button>
    </div>
  </aside>;
}
