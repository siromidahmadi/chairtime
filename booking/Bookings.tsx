import {reminder} from './reminder'
import React,{useEffect,useState} from 'react'
import {createRoot} from 'react-dom/client'
import {Drawer} from 'vaul'
import {CalendarDays, X, CalendarPlus} from 'lucide-react'

type Ticket={amount?:number,rating?:number,callback?:string,slot:string,id:string,service:string}
type Props={names:string[],prices:Record<string,number>,read:()=>Ticket[],book:()=>void}

const today=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'America/Los_Angeles'})
const upcoming=(t:Ticket)=>{
 const hour=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',hourCycle:'h23',hour:'2-digit'}).format(new Date())
 return t.slot.slice(2)>=today()+'-'+hour
}
function Bookings({read,names,prices,book}:Props){
 const date=new Intl.DateTimeFormat(window.ChairLanguage.locale,{weekday:'long',month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})
 const [open,show]=useState(false)
 const [items,setItems]=useState<Ticket[]>([])
 const [states,setStates]=useState<Record<string,string>>({})
 const [ask,setAsk]=useState('')
 const [busy,setBusy]=useState(false)
 const [error,setError]=useState('')
 const [version,reload]=useState(0)
 useEffect(()=>{
  const refresh=()=>reload(v=>v+1)
  const storage=(e:StorageEvent)=>{if(e.key==='chairTickets')refresh()}
  window.addEventListener('storage',storage)
  window.addEventListener('booked',refresh)
  window.addEventListener('focus',refresh)
  return ()=>{window.removeEventListener('storage',storage);window.removeEventListener('booked',refresh);window.removeEventListener('focus',refresh)}
 },[])
 useEffect(()=>{
  let active=true
  let tickets:Ticket[]
  try{tickets=read().sort((a,b)=>a.slot.slice(2).localeCompare(b.slot.slice(2)))}catch{setError('Cannot read saved bookings on this browser.');return}
  setItems(tickets)
  Promise.all(tickets.map(async t=>{
   try{
    const r=await fetch('/api/book',{headers:{'x-ticket':t.id,'x-details':'1'},cache:'no-store'})
    if(!r.ok)throw Error()
    const data=await r.json() as Partial<Ticket> & {status:string}
    if(data.slot)Object.assign(t,data)
    return [t.id,data.status]
   }catch{return [t.id,'unverified']}
  })).then(result=>{if(active){setItems([...tickets]);setStates(Object.fromEntries(result))}})
  return ()=>{active=false}
 },[open,version,read])
 const confirmed=items.filter(t=>upcoming(t)&&states[t.id]==='confirmed')
 const total=confirmed.reduce((sum,t)=>sum+(t.amount??prices[t.service]),0)
 async function cancel(t:Ticket){
  setBusy(true);setError('')
  try{
   const r=await fetch('/api/book',{method:'DELETE',headers:{'x-ticket':t.id}})
   if(!r.ok||!await r.json())throw Error()
   window.dispatchEvent(new CustomEvent('forgetTicket',{detail:t.id}))
   setAsk('')
  }catch{setError('Could not cancel. Check the booking status and try again.')}
  finally{setBusy(false);reload(v=>v+1)}
 }
 return <Drawer.Root open={open} onOpenChange={v=>{show(v);setAsk('');setError('')}} shouldScaleBackground={false}>
  <Drawer.Trigger className="my-trigger"><CalendarDays size={17}/> My appointments {confirmed.length>0&&<span>{confirmed.length}</span>}</Drawer.Trigger>
  <Drawer.Portal>
   <Drawer.Overlay className="my-overlay"/>
   <Drawer.Content className="my-sheet">
    <div className="my-handle"/>
    <div className="my-top"><Drawer.Title><CalendarDays size={22}/>My appointments ({items.length})</Drawer.Title><Drawer.Close aria-label="Close bookings"><X size={18}/></Drawer.Close></div>
    <Drawer.Description>Current and past visits · Los Angeles time</Drawer.Description>
    <div className="my-body">
     {!items.length&&<div className="my-empty"><CalendarDays size={46}/><h3>No bookings yet</h3>Choose a barber to book your first visit.</div>}
     {items.map(t=>{
      const i=Number(t.slot[0]),h=Number(t.slot.slice(-2)),status=states[t.id]
      const invoke=(action:string)=>{show(false);setTimeout(()=>window.dispatchEvent(new CustomEvent('visitAction',{detail:{t,action}})),400)}
      return <article key={t.id}>
       <div className="my-face" style={i===0?{background:'center/cover url(/dr-ray.jpeg)'}:{backgroundPosition:i*50+'% 0%'}}/>
       <div className="my-info"><b>{t.service}</b><div><bdi translate="no">{names[i]}</bdi> · #{t.id.slice(0,8)}</div>
        <div>{date.format(new Date(t.slot.slice(2,12)+'T12:00Z'))} · {h%12||12} {h>=12?'PM':'AM'}</div>
        <div className="my-status"><span>{status||'Checking…'}</span>
        {status==='confirmed'&&ask!==t.id&&<button onClick={()=>setAsk(t.id)}>Cancel</button>}</div>
        {status==='confirmed'&&<button onClick={()=>invoke('move')}>Reschedule</button>}
        {['completed','cancelled','no-show'].includes(status)&&<button onClick={()=>invoke('again')}>Book again</button>}
        {status==='completed'&&<button onClick={()=>invoke('review')}>{t.rating?'Edit review':'Rate visit'}</button>}
        {status==='confirmed'&&t.callback&&<div>Shop callback code <b>{t.callback}</b><br/>Share only with the shop during verification.</div>}
        {status==='confirmed'&&upcoming(t)&&<div><a download="ChairTime.ics" style={{color:'#ffa28a'}} href={'data:text/calendar;charset=utf-8,'+encodeURIComponent(reminder(t.slot,t.service,names[i],t.id.slice(0,8)))}>Add to calendar · 2h alert</a><div>Remove the event manually if you cancel.</div></div>}
        {status==='confirmed'&&ask===t.id&&<div className="my-confirm">Cancel this appointment?<div><button disabled={busy} onClick={()=>setAsk('')}>Keep</button> <button disabled={busy} onClick={()=>cancel(t)}>Yes, cancel</button></div></div>}
       </div><b>${t.amount??prices[t.service]}</b>
      </article>
     })}
    </div>
    {error&&<div role="alert">{error}</div>}
    {items.length>0&&<div className="my-sum"><div>Upcoming total · {confirmed.length} confirmed</div><b>${total}</b></div>}
    <div className="my-actions"><Drawer.Close>Close</Drawer.Close><button className="cta" onClick={()=>{show(false);setTimeout(book,400)}}><CalendarPlus size={17}/> Book a visit</button></div>
   </Drawer.Content>
  </Drawer.Portal>
 </Drawer.Root>
}
export function bookings(host:HTMLElement,props:Props){createRoot(host).render(<Bookings {...props}/>)}
