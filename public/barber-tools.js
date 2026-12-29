const privateMode=()=>key.startsWith('private:')||key.startsWith('session:')
const bookLink=()=>location.origin+'/'+slug[index]
const styles=()=>Object.keys(servicePrices).map(s=>'<option value="'+s+'">'+s+'</option>').join('')
function refreshNames(){
 team.forEach((p,i)=>{
  names[i]=p.name
  if(!owner)$('who').options[i+1].text=p.name
 })
 if(!owner&&index>=0){
  $('person').textContent=names[index]
  if(team[index].avatar)$('portrait').style.background='center/cover url('+team[index].avatar+')'
 }
}
async function profiles(){
 await loadTeam();refreshNames()
}
function editBarber(){
 if(!privateMode())return alert(ChairLanguage.tr('Sign in with your private barber code to edit your profile.'))
 const p=structuredClone(team[index]);delete p.reviews
 const d=modal('My barber profile',`<label>Name<input id=editName maxlength=40></label><label>Specialty<input id=editBio maxlength=60></label>
 <details><summary>Profile photo & portfolio</summary><p>Upload photos you have permission to publish. Images are cropped square.</p>
 <img id=headshot hidden alt="Profile"><label>Profile photo<input id=avatar type=file accept="image/*"></label>
 <label>Portfolio haircut<select id=cutName>${styles()}</select></label><label>Add up to six photos<input type=file accept="image/*" id=uploadCut></label><div id=gallery></div></details>
 <details><summary>Hours, lunch & vacation</summary><p>Pacific time · One-hour slots. Existing appointments are preserved.</p><div id=week class=tools></div>
 <label>First appointment<select id=opens></select></label><label>Closing time<select id=closes></select></label>
 <label>Lunch break<select id=lunch><option value="-1">None</option></select></label>
 <label>Vacation starts<input id=away type=date></label><label>Last day away<input id=back type=date></label></details>
 <details><summary>Service prices · USD</summary><p>New prices apply to future bookings.</p><div id=rates></div></details>
 <button id=publish class=primary>Save changes</button>`)
 const say=s=>d.querySelector('.feedback').textContent=s
 $('editName').value=p.name;$('editBio').value=p.bio
 function photos(){
  $('headshot').hidden=!p.avatar
  if(p.avatar)$('headshot').src=p.avatar
  $('gallery').replaceChildren()
  p.gallery.forEach((g,i)=>{
   const row=document.createElement('div')
   row.className='photoRow'
   const img=new Image();img.src=g.image;img.alt=g.style
   row.append(img,g.style,btn('Remove',()=>{p.gallery.splice(i,1);photos()}))
   $('gallery').append(row)
  })
 }
 photos()
 for(const field of ['avatar','uploadCut'])$(field).onchange=async e=>{
  $('publish').disabled=true
  try{
   const image=await shrink(e.target.files[0])
   if(field==='avatar')p.avatar=image
   else if(p.gallery.length>=6)throw Error('Remove a photo first.')
   else p.gallery.unshift({style:$('cutName').value,image})
   photos()
  }catch(e){say(e.message)}finally{$('publish').disabled=false}
 }
 for(const [i,label] of ['Mon','Tue','Wed','Thu','Fri','Sat'].entries())$('week').insertAdjacentHTML('beforeend','<label><input type=checkbox value="'+(i+1)+'" '+(p.days.includes(i+1)?'checked':'')+'>'+label+'</label>')
 for(let h=10;h<=18;h++){
  if(h!==18){$('opens').add(new Option(time(h),h));$('lunch').add(new Option(time(h),h))}
  if(h!==10)$('closes').add(new Option(time(h),h))
 }
 $('opens').value=p.start;$('closes').value=p.end;$('lunch').value=p.breakAt;$('away').value=p.away;$('back').value=p.back
 for(const [name,cost] of Object.entries(p.prices)){
  const label=document.createElement('label');label.textContent=name
  const input=document.createElement('input');input.type='number';input.min=1;input.max=999;input.value=cost
  input.oninput=()=>p.prices[name]=+input.value
  label.append(input);$('rates').append(label)
 }
 $('publish').onclick=async()=>{
  Object.assign(p,{name:$('editName').value.trim(),bio:$('editBio').value.trim(),days:[...$('week').querySelectorAll(':checked')].map(c=>+c.value),start:+$('opens').value,end:+$('closes').value,breakAt:+$('lunch').value,away:$('away').value,back:$('back').value})
  try{
   const r=await fetch('/api/profile',{method:'POST',headers:{'Content-Type':'application/json','x-barber':key},body:JSON.stringify(p)})
   if(!r.ok)throw Error('Check your name, hours, lunch time, vacation dates and whole-dollar prices ($1–999).')
   await profiles();draw();d.close()
  }catch(e){say(e.message)}
 }
}
function walkIn(){
 const p=team[index],day=today(),slots=openHours(p,day).map(h=>index+'-'+day+'-'+h).filter(slot=>!rows.some(r=>r.slot===slot))
 if(!slots.length)return alert(ChairLanguage.tr('No open times today.'))
 const d=modal('Walk-in · Today','<label>Nickname<input maxlength=32 id=walkName></label><label>Service<select id=walkService>'+styles()+'</select></label><label>Open time<select id=walkTime></select></label><button id=addWalk class=primary>Add walk-in</button>')
 for(const slot of slots)$('walkTime').add(new Option(time(+slot.slice(-2)),slot))
 $('addWalk').onclick=()=>{const values={action:'walk',service:$('walkService').value,nickname:$('walkName').value||'Walk-in',slot:$('walkTime').value};d.close();$('todayBtn').click();sync(values)}
}
function clients(){
 if(!privateMode())return alert(ChairLanguage.tr('Use your private barber code to open client history.'))
 const d=modal('Clients','<p>Visits are grouped by customer account. Guest visits stay separate.</p>')
 const groups=new Map()
 for(const r of rows.filter(r=>r.status!=='blocked').slice().reverse()){
  const id=r.clientId||r.id
  if(!groups.has(id)){
   const group=document.createElement('details'),title=document.createElement('summary')
   title.textContent=(r.nickname||r.client?.name||'Guest')+' · '+id.slice(0,6)
   group.append(title);d.append(group);groups.set(id,group)
  }
  const line=document.createElement('p')
  line.translate=false;line.textContent=full(dateOf(r))+' · '+ChairLanguage.tr(r.service)+' · '+ChairLanguage.tr(r.status)+(r.note?' · '+r.note:'')
  groups.get(id).append(line)
 }
}
function setupBarber(){
 if(owner)return
 const tools=document.createElement('div');tools.className='tools'
 if(!privateMode()){
  tools.textContent='Demo schedule · Sign in with a private code for full access.'
  $('push').before(tools);return
 }
 tools.append(btn('My profile',editBarber),btn('Clients',clients),btn('Walk-in',walkIn),btn('Share link',async()=>{
  if(navigator.share){try{await navigator.share({title:names[index],url:bookLink()});return}catch{}}
  const d=modal('Personal booking link','<code></code>');d.querySelector('code').textContent=bookLink()
 }))
 $('push').before(tools)
}
profiles().catch(()=>{})
