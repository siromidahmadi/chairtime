const elBy=id=>document.getElementById(id)
const slug=['dr-ray','jordan','miles']
let team=[]
const loadTeam=async()=>{const r=await fetch('/api/profile',{cache:'no-store'});if(!r.ok)throw Error();team=await r.json();return team}
const pacificDay=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'America/Los_Angeles'})
function openHours(p,day){
 if(!p.days.includes(new Date(day+'T12:00Z').getUTCDay())||p.away&&day>=p.away&&day<=p.back)return []
 return Array.from({length:p.end-p.start},(_,i)=>p.start+i).filter(h=>h!==p.breakAt)
}
async function shrink(file){
 if(!file||!file.type.startsWith('image/')||file.size>15000000)throw Error('Choose an image under 15 MB.')
 const img=await createImageBitmap(file),c=document.createElement('canvas'),w=Math.min(img.width,img.height)
 c.width=c.height=480
 c.getContext('2d').drawImage(img,(img.width-w)/2,(img.height-w)/2,w,w,0,0,480,480)
 img.close()
 for(const quality of [.86,.66,.45,.25]){
  const data=c.toDataURL('image/jpeg',quality)
  if(data.length<95000)return data
 }
 throw Error('Please try a smaller photo.')
}
function modal(title,html){
 const d=document.createElement('dialog')
 d.className='account-panel'
 d.innerHTML='<div class="topline"><h2></h2><button aria-label="Close">✕</button></div>'+html+'<p class="feedback" role="status"></p>'
 d.querySelector('h2').textContent=title
 d.querySelector('button').onclick=()=>d.close()
 document.body.append(d)
 d.onclose=()=>d.remove()
 d.showModal()
 return d
}
function nextDays(){
 return Array.from({length:14},(_,i)=>new Date(Date.parse(pacificDay())+(i+1)*86400000).toISOString().slice(0,10))
}
async function reschedule(t,staffKey){
 const d=modal('Reschedule','<p>Your original time stays reserved until the new time is confirmed.</p><div id=choices>Checking times…</div>')
 try{
 const taken=await (await fetch('/api/book',{cache:'no-store'})).json()
 const i=+t.slot[0],p=(await loadTeam())[i],choices=d.querySelector('#choices')
 choices.textContent=''
 for(const day of nextDays()){
  const free=openHours(p,day).filter(h=>!taken.includes(i+'-'+day+'-'+h))
  if(!free.length)continue
  const group=document.createElement('details')
  const label=new Date(day+'T12:00Z').toLocaleDateString(ChairLanguage.locale,{weekday:'long',month:'short',day:'numeric',timeZone:'UTC'})
  group.innerHTML='<summary>'+label+' · '+free.length+' open</summary>'
  for(const h of free){
   const button=document.createElement('button')
   button.textContent=(h%12||12)+(h>=12?' PM':' AM')
   button.onclick=async()=>{
    const to=i+'-'+day+'-'+h
    if(!confirm(ChairLanguage.tr('Move to {0} at {1} Pacific?',label,button.textContent)))return
    try{
     const r=await fetch(staffKey?'/api/barber':'/api/book',{method:'PATCH',headers:{'Content-Type':'application/json',...(staffKey?{'x-barber':staffKey}:{'x-ticket':t.id})},body:JSON.stringify({action:'move',slot:t.slot,id:t.id,to})})
     if(!r.ok)throw Error()
     d.close()
     if(staffKey)sync()
     else{storeTickets(saved().map(x=>x.id===t.id?{...x,slot:to}:x));alert(ChairLanguage.tr('Appointment moved. Replace any calendar reminder with the new date.'))}
    }catch{d.querySelector('.feedback').textContent='Could not move this visit. Refresh and check availability.'}
   }
   group.append(button)
  }
  choices.append(group)
 }
 if(!choices.children.length)choices.textContent='No other openings in the next two weeks.'
 }catch{d.querySelector('.feedback').textContent='Unable to load times.'}
}
