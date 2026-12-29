const $=id=>document.getElementById(id),owner=!$('who')
const names=['Dr. Ray','Jordan Lee','Miles Brooks']
const today=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'America/Los_Angeles'})
const dateOf=r=>r.slot.slice(2,12),by=r=>Number(r.slot[0])
const full=d=>new Date(d+'T12:00Z').toLocaleDateString(ChairLanguage.locale,{dateStyle:'full',timeZone:'UTC'})
const time=h=>(h%12||12)+(h>=12?' PM':' AM')
const price=r=>r.amount??servicePrices[r.service]
const sum=items=>'$'+items.reduce((s,r)=>s+price(r),0).toLocaleString('en-US')
const labels={paid:'Mark paid in person',undo:'Undo paid',cancel:'Cancel',complete:'Complete',block:'Block',unblock:'Reopen'}
let key='',rows=[],index=-1,scope=-1,view='upcoming',loading=false
function btn(label,fn){
 const el=document.createElement('button')
 el.textContent=label;el.onclick=fn;return el
}
function action(r,a){
 const text=ChairLanguage.tr(labels[a])+' · '+names[by(r)]+' · '+full(dateOf(r))+' · '+ChairLanguage.translate(time(+r.slot.slice(-2)))
 if(confirm(text+(a==='paid'?' · '+sum([r])+' '+ChairLanguage.tr('received at the shop'):'')+'?'))sync({slot:r.slot,id:r.id,action:a})
}
function draw(){
 const now=today(),day=view==='today'?now:$('picker').value
 if(view==='today')$('picker').value=now
 const scheduled=rows.filter(r=>r.status!=='blocked'&&(day?dateOf(r)===day:view==='history'?['completed','no-show'].includes(r.status):dateOf(r)>=now&&r.status==='confirmed'))
 const data=scheduled.filter(r=>scope<0||by(r)===scope).sort((a,b)=>(view==='history'?-1:1)*a.slot.slice(2).localeCompare(b.slot.slice(2)))
 for(const [id,mode] of [['upcoming','upcoming'],['todayBtn','today'],['historyBtn','history']]){
  $(id).className=view===mode?'hot':''
  $(id).setAttribute('aria-pressed',String(view===mode))
 }
 $('heading').textContent=day?full(day):view==='history'?'Visit history · All time':'Upcoming appointments'
 $('team').replaceChildren()
 if(owner)for(const who of [-1,0,1,2]){
  const group=scheduled.filter(r=>who<0||by(r)===who)
  const card=btn('',()=>{scope=who;draw()})
  card.setAttribute('aria-pressed',String(scope===who))
  card.innerHTML=(who<0?'<small style="display:block;height:52px">CHAIRTIME</small>':'<i style="background-position:'+who*50+'% 0%"></i>')+(names[who]||'All barbers')+'<span>'+group.length+' visits · '+sum(group)+'</span>'
  if(team[who]?.avatar)card.querySelector('i').style.background='center/cover url('+team[who].avatar+')'
  $('team').append(card)
 }
 const done=data.filter(r=>r.status==='completed'),paid=done.filter(r=>r.paid)
 const stats=view==='upcoming'?[['Booked value',sum(data)],['Visits',data.length],['Next visit',data.length?time(+data[0].slot.slice(-2)):'—']]:
 [['Paid in person',sum(paid)],['Unpaid · completed',sum(done.filter(r=>!r.paid))],['Service total',sum(done)]]
 if(view==='history')stats.push(['Completed',done.length],['This month',sum(done.filter(r=>dateOf(r).slice(0,7)===now.slice(0,7)))],['Paid visits',paid.length])
 if(day)stats.push(['Completed',done.length],['Scheduled',data.filter(r=>r.status==='confirmed').length],['Open slots',team.reduce((n,p,i)=>n+(scope<0||i===scope?openHours(p,day).filter(h=>!rows.some(r=>r.slot===i+'-'+day+'-'+h)).length:0),0)])
 $('stats').innerHTML=stats.map(([k,v])=>'<div>'+k+'<b>'+v+'</b></div>').join('')
 const box=$('blocks')
 box.hidden=!day||day<now||Date.parse(day)-Date.parse(now)>14*86400000||!new Date(day).getUTCDay()
 box.replaceChildren()
 if(!box.hidden){
  box.innerHTML='<small>Availability</small><p>'+(scope<0?'Select a barber above to edit time slots.':'Tap an open time to block it or a blocked time to reopen it. Booked times are locked.')+'</p>'
  if(scope>=0)for(let h=10;h<18;h++){
   const slot=scope+'-'+day+'-'+h,r=rows.find(x=>x.slot===slot),held=r?.status==='blocked'
   if(team[scope]&&!openHours(team[scope],day).includes(h)&&!r)continue
   const button=btn(time(h)+(held?' · Blocked':r?' · Booked':''),()=>action(r||{slot},held?'unblock':'block'))
   button.disabled=!!r&&!held;button.className=held?'held':'';box.append(button)
  }
 }
 $('list').replaceChildren()
 if(!data.length)$('list').textContent=view==='history'?'No completed visits yet.':'No appointments in this view.'
 for(const r of data){
  const el=document.createElement('article')
  el.innerHTML='<time>'+full(dateOf(r))+'<span>'+time(+r.slot.slice(-2))+'</span></time><div class=meta><strong></strong><span></span><span></span></div><div class=price>'+sum([r])+'</div>'
  const meta=el.querySelector('.meta')
  meta.children[0].textContent=r.service
  meta.children[1].translate=false;meta.children[1].textContent=(owner?names[by(r)]+' · ':'')+(r.nickname||ChairLanguage.tr('Guest'))+' · #'+r.id.slice(0,8)
  if(r.client){
   if(r.client.name)meta.children[1].textContent+=(r.client.name?' · '+r.client.name:'')
   if(r.client.phone){
    const link=document.createElement('a')
    link.href='tel:'+r.client.phone
    link.textContent=r.client.phone+(r.client.verified?' · Verified':r.client.manual?' · Confirmed by shop':' · Unverified')
    meta.append(link)
    if(owner&&r.client.manualText&&(r.client.manual||r.client.verified)){
     const message=ChairLanguage.tr('ChairTime reminder: Your visit with {0} is booked for {1} at {2} Pacific. Pay at the shop.',names[by(r)],full(dateOf(r)),ChairLanguage.translate(time(+r.slot.slice(-2))))
     const draft=document.createElement('details')
     draft.innerHTML='<summary>Prepare reminder text</summary><p></p><a>Open Messages</a><span>Review before sending. Carrier rates may apply.</span>'
     draft.querySelector('p').textContent=message
     draft.querySelector('a').href='sms:'+r.client.phone+(/iPhone|iPad/.test(navigator.userAgent)?'&':'?')+'body='+encodeURIComponent(message)
     meta.append(draft)
    }
    if(owner&&!r.client.verified&&!r.client.manual)meta.append(btn('Verify by call',()=>{
     const code=prompt(ChairLanguage.tr('Call the listed number first. Ask for the six-digit code under My appointments.'))
     if(code)sync({action:'callback',slot:r.slot,id:r.id,code:code.trim()})
    }))
   }
  }
  meta.children[2].textContent=r.paid?'Paid in person':r.status==='completed'?'Completed · Unpaid':'Confirmed'
  if(r.note){const n=document.createElement('p');n.textContent=r.note;meta.append(n)}
  if(r.reference){const img=new Image();img.src=r.reference;img.className='reference';img.alt='Haircut reference';meta.append(img)}
  if(r.status==='no-show')meta.children[2].textContent='No-show'
  if(!owner&&privateMode()&&r.status==='confirmed'){
   el.append(btn('Move',()=>reschedule(r,key)),btn('No-show',()=>{if(confirm(ChairLanguage.tr('Mark this visit as missed?')))sync({action:'absent',slot:r.slot,id:r.id})}))
  }
  const actions=r.status==='no-show'||!owner&&!privateMode()?[]:r.status==='confirmed'?['cancel','complete']:r.paid?(owner?['undo']:[]):['paid']
  for(const a of actions){
   const button=btn(labels[a],()=>action(r,a))
   if(['paid','complete'].includes(a))button.className='hot'
   el.append(button)
  }
  $('list').append(el)
 }
}
async function sync(change){
 if(loading)return
 loading=true
 const headers={'x-barber':key,'Content-Type':'application/json'}
 try{
  let conflict=false
  if(change){
   const update=await fetch('/api/barber',{method:'PATCH',headers,body:JSON.stringify(change)})
   conflict=!update.ok
  }
  const res=await fetch('/api/barber',{headers})
  if(res.status===401){$('notice').textContent='Check your sign-in details.';return}
  if(!res.ok)throw Error()
  const data=await res.json()
  if(!team.length)await profiles()
  if(owner!==(data.index===3))throw Error()
  if(index===-1){
   index=data.index;scope=owner?-1:index;notifications();setupBarber()
   $('login').hidden=true;$('board').hidden=$('logout').hidden=false;$('phone').value=''
   $('person').textContent=owner?'Shop overview':names[index]
   if(!owner)$('portrait').style.backgroundPosition=index*50+'% 0%'
  }else{
   const fresh=data.rows.find(r=>r.status==='confirmed'&&!rows.some(x=>x.id===r.id))
   if(fresh){
    $('flash').textContent='New booking · '+names[by(fresh)]+' · '+full(dateOf(fresh))+' · '+time(+fresh.slot.slice(-2))+' →'
    $('flash').hidden=false
    $('flash').onclick=()=>{scope=by(fresh);$('picker').value=dateOf(fresh);view='date';$('flash').hidden=true;draw()}
   }
  }
  $('notice').textContent=conflict?(change.action==='callback'?'Check the code and wait 10 seconds before retrying.':'Could not apply that change. Check the refreshed schedule.'):''
  if(change||JSON.stringify(rows)!==JSON.stringify(data.rows)||!$('stats').children.length){rows=data.rows;draw()}
 }catch{$('notice').textContent='Could not sync. Check your connection and refresh.'}
 finally{loading=false}
}
let useOTP=false
if(!owner)fetch('/api/verify').then(r=>r.json()).then(c=>{
 if(!c.staff)return
 useOTP=true
 $('login').querySelector('p').textContent='Select your name and verify your registered mobile number.'
 $('phone').parentElement.firstChild.textContent='Mobile number'
 $('login').querySelector('button').textContent='Text sign-in code'
 $('phone').parentElement.insertAdjacentHTML('afterend','<input hidden id=otp inputmode=numeric autocomplete=one-time-code placeholder="Verification code">')
}).catch(()=>{})
$('login').onsubmit=async e=>{
 e.preventDefault()
 if(loading)return
 const input=$('phone').value.trim()
 key=owner?'owner:'+input:/^[a-f0-9]{24}$/i.test(input)?'private:'+$('who').value+':'+input.toLowerCase():$('who').value+':'+input.replace(/[ ().+-]/g,'').replace(/^1(?=\d{10}$)/,'')
 if(useOTP){
  try{
   const code=$('otp').value.trim()||undefined
   const r=await fetch('/api/verify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({phone:'+1'+key.slice(2),index:+$('who').value,code})})
   if(!r.ok)throw Error()
   if(!code){$('otp').hidden=false;$('login').querySelector('button').textContent='Verify and sign in';$('notice').textContent='Enter your code.';return}
   key=(await r.json()).token
   $('otp').value=''
  }catch{$('notice').textContent='Check your number or code and try again.';return}
 }
 sync()
}
$('logout').onclick=()=>location.reload()
$('historyBtn').onclick=()=>{view='history';$('picker').value='';draw()}
$('picker').onchange=()=>{view=$('picker').value?'date':'upcoming';draw()}
$('todayBtn').onclick=()=>{view='today';draw()}
$('upcoming').onclick=()=>{view='upcoming';$('picker').value='';draw()}
setInterval(()=>{if(index>=0&&!document.hidden)sync()},15000)

window.addEventListener('chair-language',()=>{if(index>=0)draw()})
