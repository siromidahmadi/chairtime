function contactForm(){
 const region=document.getElementById('contact')
 region.innerHTML=`<summary>Contact details · Optional</summary>
 <p>For appointment updates only. The owner and verified barber can see these details until completion or cancellation. Use sample details for this demo.</p>
 <label>First name<input id=firstName maxlength=50 autocomplete=given-name></label>
 <label>US mobile<input id=cell type=tel autocomplete=tel placeholder="(213) 555-0100"></label>
 <div hidden id=texts><button id=sendCode type=button>Text verification code</button>
 <label>Verification code<input id=otp inputmode=numeric autocomplete=one-time-code maxlength=10></label></div>
 <div id=consent hidden><label><input id=optIn type=checkbox> Send one reminder by text two hours before my appointment. Message and data rates may apply. Reply STOP to opt out.</label></div>
 <div id=manualConsent><label><input id=manualText type=checkbox> The shop may text me a reminder for this visit after verifying my number. Carrier rates may apply.</label></div>
 <div id=smsStatus role=status>No automated texts. If you leave a number, the shop can call to verify it. Find your code under My appointments.</div>`
 const q=id=>region.querySelector('#'+id)
 fetch('/api/verify').then(r=>r.json()).then(cfg=>{
  q('texts').hidden=!cfg.sms;q('consent').hidden=!cfg.reminders;q('manualConsent').hidden=cfg.reminders
  if(cfg.sms)q('smsStatus').textContent='If you enter a mobile number, request a verification code. Message rates may apply.'
 }).catch(()=>{})
 q('sendCode').onclick=async()=>{
  const phone=customerPhone()
  if(!phone||!/^\+1[2-9]\d{9}$/.test(phone)){q('smsStatus').textContent='Enter a US mobile number.';return}
  q('sendCode').disabled=true
  try{
   const r=await fetch('/api/verify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({phone})})
   q('smsStatus').textContent=r.ok?'Code sent. Enter it before confirming.':'Could not send. Wait a minute and try again.'
  }catch{q('smsStatus').textContent='Connection failed.'}
  finally{q('sendCode').disabled=false}
 }
}
function customerPhone(){
 const value=document.getElementById('cell').value.trim()
 return value?'+1'+value.replace(/[+(). -]/g,'').replace(/^1(?=\d{10}$)/,''):''
}
function details(){
 const q=id=>document.getElementById(id)
 const phone=customerPhone(),code=q('otp').value.trim(),optIn=!q('consent').hidden&&q('optIn').checked,manualText=!q('manualConsent').hidden&&q('manualText').checked
 if((phone&&!/^\+1[2-9]\d{9}$/.test(phone))||((optIn||manualText)&&!phone)||(!q('texts').hidden&&phone&&!code)){
  q('contact').open=true
  msg.textContent='Check your mobile number and any required verification code.'
  return null
 }
 return {name:q('firstName').value.trim(),phone,code,optIn,manualText}
}
