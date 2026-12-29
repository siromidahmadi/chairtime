let customerKey=localStorage.getItem('chairClient')||'',member=null
const ticketKey=()=>customerKey?'chairVisits-'+customerKey.slice(0,12):'chairTickets'
function storeTickets(tickets){
 localStorage.setItem(ticketKey(),JSON.stringify(tickets))
 window.dispatchEvent(new Event('booked'))
}
async function accountRequest(token,data){
 const r=await fetch('/api/customer',{method:data?'POST':'GET',headers:{'x-customer':token,'Content-Type':'application/json'},body:data?JSON.stringify(data):undefined,cache:'no-store'})
 if(!r.ok)throw Error('Check your account code or try again.')
 return r.json()
}
async function loginCustomer(token){
 const result=await accountRequest(token)
 customerKey=token;localStorage.chairClient=token;member=result.profile
 const prior=saved()
 storeTickets(result.tickets.map(t=>({...prior.find(a=>a.id===t.id),...t})))
 elBy('memberButton').translate=!member.name;elBy('memberButton').textContent=member.name||'My profile'
}
function profileDialog(){
 const d=modal(member?'My profile':'Customer account',member?
 '<label>First name<input id=given maxlength=50></label><label>Mobile number<input id=mobile type=tel></label><label>Default haircut preferences<textarea id=notes maxlength=180></textarea></label><p>These details fill in your next booking. You can edit them before confirming.</p><button class=primary id=saveMember>Save profile</button><button id=leave>Sign out</button><details id=access><summary>Private sign-in code</summary><p>Save this code somewhere private. Use it to sign in on another device. Anyone with it can access your bookings.</p><code></code></details>':
 '<p>Save preferences, favorites and future visits across devices. You can still book as a guest. Guest bookings stay in this browser under guest mode.</p><button id=join class=primary>Create free account</button><label>Already registered?<input id=secret type=password placeholder="Private sign-in code"></label><button id=enter>Sign in</button>')
 const say=t=>d.querySelector('.feedback').textContent=t
 if(!member){
  async function enter(token,create){
   try{
    if(create)token=(await accountRequest('',{create:true})).token
    await loginCustomer(token);d.remove();profileDialog();elBy('access').open=create
   }catch(e){say(e.message)}
  }
  elBy('join').onclick=()=>enter('',true)
  elBy('enter').onclick=()=>enter(elBy('secret').value.trim(),false)
  return
 }
 elBy('given').value=member.name;elBy('mobile').value=member.phone;elBy('notes').value=member.note
 d.querySelector('code').textContent=customerKey
 elBy('leave').onclick=()=>{
  if(!confirm(ChairLanguage.tr('Keep your private code to sign back in. Sign out now?')))return
  localStorage.removeItem(ticketKey());delete localStorage.chairClient;location.href='/chair'
 }
 elBy('saveMember').onclick=async()=>{
  const num=elBy('mobile').value.replace(/\D/g,'').replace(/^1(?=\d{10}$)/,'')
  if(num&&!/^[2-9]\d{9}$/.test(num))return say('Enter a US phone number.')
  const next={...member,name:elBy('given').value.trim(),phone:num?'+1'+num:'',note:elBy('notes').value}
  try{await accountRequest(customerKey,next);member=next;elBy('memberButton').translate=!next.name;elBy('memberButton').textContent=next.name||'My profile';d.close()}catch(e){say(e.message)}
 }
}
const favorites=()=>member?.favorites||JSON.parse(localStorage.chairFavorites||'[]')
async function favorite(id){
 const items=favorites(),next=items.includes(id)?items.filter(i=>i!==id):[...items,id]
 if(member){
  try{await accountRequest(customerKey,{...member,favorites:next});member.favorites=next}catch{alert(ChairLanguage.tr('Could not save favorite.'));return}
 }else localStorage.chairFavorites=JSON.stringify(next)
 markFavorites()
}
function markFavorites(){
 if(!elBy('favCut'))return
 elBy('favCut').textContent=(favorites().includes(services[service])?'♥ ':'♡ ')+services[service]
 elBy('favBarber').textContent=(favorites().includes(String(current))?'♥ ':'♡ ')+(current===0?people[current][0]:people[current][0].split(' ')[0])
}
function favoritePanel(){
 const d=modal('Favorites','<p>Tap a barber or haircut to book. Saved haircuts open with the barber selected on the home screen.</p>')
 if(!favorites().length)d.querySelector('p').textContent='Open a barber’s profile and tap a heart to save a barber or haircut.'
 for(const id of favorites()){
  const b=document.createElement('button'),isPerson=/^[012]$/.test(id)
  b.textContent='♥ '+(isPerson?people[+id][0]:id)
  b.onclick=()=>{d.close();startVisit(isPerson?+id:current,isPerson?'Cut':id)}
  d.append(b)
 }
}
function startVisit(i,style){
 move(i-current);showProfile();service=services.indexOf(style);elBy('styleChoice').value=service;syncLook();updateCalendar()
}
function extras(){
 const info=elBy('prefs')
 info.innerHTML='<summary>Haircut notes & reference photo</summary><label>Shared with your barber<textarea id=preference maxlength=180 placeholder="Short sides, keep the length on top"></textarea></label><label>Reference photo<input id=refFile type=file accept="image/*"></label><img hidden class=reference id=refPreview alt="Haircut reference">'
 elBy('refFile').onchange=async e=>{
  const img=elBy('refPreview');img.hidden=true
  if(!e.target.files.length)return
  try{img.src=await shrink(e.target.files[0]);img.hidden=false}catch(err){alert(ChairLanguage.tr(err.message))}
 }
 if(member){elBy('firstName').value=member.name;elBy('cell').value=member.phone;elBy('preference').value=member.note}
 const reviews=team[current].reviews
 const results=elBy('ratingList')
 if(reviews.length){
  results.querySelector('summary').textContent='★ '+(reviews.reduce((n,r)=>n+r.rating,0)/reviews.length).toFixed(1)+' · '+reviews.length+' reviews'
  for(const r of reviews){const p=document.createElement('p');p.textContent='★'.repeat(r.rating)+' '+r.review;results.append(p)}
 }else results.hidden=true
 markFavorites()
}
window.addEventListener('visitAction',e=>{
 const {action,t}=e.detail
 if(action==='move')return reschedule(t)
 if(action==='again')return startVisit(+t.slot[0],t.service)
 const d=modal('Review your visit','<label>Rating<select id=stars>'+[5,4,3,2,1].map(n=>'<option value='+n+'>'+n+' stars</option>').join('')+'</select></label><label>Public review · Please leave out personal details<textarea maxlength=300 id=comment></textarea></label><button id=publishReview class=primary>Publish review</button>')
 elBy('publishReview').onclick=async()=>{
  const r=await fetch('/api/book',{method:'PATCH',headers:{'x-ticket':t.id,'Content-Type':'application/json'},body:JSON.stringify({rating:+elBy('stars').value,review:elBy('comment').value})})
  if(r.ok){d.close();await loadTeam();window.dispatchEvent(new Event('booked'))}else d.querySelector('.feedback').textContent='Only completed appointments can be reviewed.'
 }
})
function paintTeam(names){
 team.forEach((p,i)=>{
  names[i]=people[i][0]=p.name;people[i][1]=p.bio
  const card=deck.children[i]
  card.querySelector('b').textContent=p.name
  card.querySelector('b').nextSibling.textContent=p.bio
  if(p.avatar){const img=card.querySelector('.photo');img.style.background='center / cover url('+p.avatar+')'}
 })
 move(0)
}
async function init(){
 const names=people.map(p=>p[0])
 ChairCalendar.bookings(elBy('myBookings'),{names,prices:servicePrices,read:saved,book:()=>showProfile()})
 if(customerKey)try{await loginCustomer(customerKey)}catch{elBy('memberButton').textContent='Reconnect'}
 try{
  await loadTeam()
  paintTeam(names)
  window.addEventListener('focus',async()=>{
   if(!box.open&&!document.querySelector('dialog[open]')){
    try{await loadTeam();if(!box.open)paintTeam(names)}catch{}
   }
  })
  const param=new URLSearchParams(location.search).get('barber'),direct=param==='alex'?0:slug.indexOf(param)
  move(direct<0?0:direct-current)
  if(direct>=0&&!box.open)showProfile()
 }catch{profile.textContent='Reload barber profiles';profile.onclick=()=>location.reload()}
}
init()
window.addEventListener('forgetTicket',e=>storeTickets(saved().filter(t=>t.id!==e.detail)))
