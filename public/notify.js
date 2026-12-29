async function notifications(){
 const button=$('push'),note=$('pushInfo')
 if(!('serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window)){
  button.hidden=true;note.textContent='Dashboard alerts are on. For iPhone push alerts, add this page to your Home Screen and open it there.';return
 }
 const role=owner?'owner':String(index)
 const active=()=>localStorage.staffPush===role
 const test=document.createElement('button')
 test.textContent='Test push'
 test.style.marginLeft='8px'
 button.after(test)
 let timer
 navigator.serviceWorker.addEventListener('message',e=>{
  if(e.data!=='chairtime-delivered'||!test.disabled)return
  clearTimeout(timer)
  test.disabled=false
  note.textContent='Push received on this device.'
 })
 test.onclick=async()=>{
  test.disabled=true
  note.textContent='Waiting for this device to receive the test…'
  try{
   const registration=await navigator.serviceWorker.getRegistration()
   const sub=await registration?.pushManager.getSubscription()
   if(!sub){delete localStorage.staffPush;label();throw Error('Enable push alerts again on this device.')}
   const res=await fetch('/api/alerts',{method:'POST',headers:{'Content-Type':'application/json','x-barber':key},body:JSON.stringify({endpoint:sub.endpoint,test:true})})
   if(!res.ok)throw Error(res.status===429?'Wait 15 seconds before testing again.':'Test failed. Turn alerts off and enable them again.')
   if(test.disabled)timer=setTimeout(()=>{test.disabled=false;note.textContent='Push service accepted the test. Delivery on this device is still unconfirmed.'},20000)
  }catch(e){test.disabled=false;note.textContent=e.message}
 }
 function label(){test.hidden=!active();button.textContent=active()?'Turn off push alerts':'Enable push alerts'}
 label()
 button.onclick=async()=>{
  button.disabled=true
  try{
   const remove=active()
   if(!remove&&await Notification.requestPermission()!=='granted')throw Error('Allow notifications in your browser settings.')
   await navigator.serviceWorker.register('/staff-sw.js')
   const reg=await navigator.serviceWorker.ready
   let sub=await reg.pushManager.getSubscription()
   if(!remove&&!sub){
    const data=await (await fetch('/api/alerts')).json()
    sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:data.key})
   }
   if(sub){
    const r=await fetch('/api/alerts',{method:'POST',headers:{'Content-Type':'application/json','x-barber':key},body:JSON.stringify({endpoint:sub.endpoint,remove})})
    if(!r.ok)throw Error('Push unavailable on this browser. Try Safari, Chrome or Firefox.')
    if(remove)await sub.unsubscribe()
   }
   if(remove)delete localStorage.staffPush
   else{
    localStorage.staffPush=role
    await (await caches.open('staff-route')).put('/last-role',new Response(role))
   }
   label()
   note.textContent=remove?'Push alerts off.':'New bookings will notify this device, even when signed out.'
  }catch(e){note.textContent=e.message}
  finally{button.disabled=false}
 }
}
