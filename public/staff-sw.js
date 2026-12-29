self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('push',event=>event.waitUntil((async()=>{
 const tabs=await clients.matchAll({type:'window',includeUncontrolled:true})
 const language=await (await caches.open('staff-route')).match('/language')
 const body=({fa:'اعلان نوبت · برای دیدن پنل بزنید.',es:'Aviso de agenda · Toca para abrir tu panel.'})[await language?.text()]||'Schedule alert · Tap to open your dashboard.'
 await self.registration.showNotification('ChairTime',{body,tag:'chairtime-booking',renotify:true})
 for(const tab of tabs)tab.postMessage('chairtime-delivered')
})()))
self.addEventListener('notificationclick',e=>{
 e.notification.close()
 e.waitUntil((async()=>{
  const page=await (await caches.open('staff-route')).match('/last-role')
  const route=page&&await page.text()==='owner'?'/owner':'/barber'
  const tabs=await clients.matchAll({type:'window',includeUncontrolled:true})
  const tab=tabs.find(t=>new URL(t.url).pathname===route)
  if(tab)return tab.focus()
  return clients.openWindow(route)
 })())
})
