import {env} from 'cloudflare:workers'
import {getDb} from '../db'
import {devices,limits} from '../db/schema'
import {eq,inArray,lt} from 'drizzle-orm'
const conf=env as unknown as Record<string,string>
const bytes=(s:string)=>new TextEncoder().encode(s)
const url64=(s:string)=>btoa(s).replace(/=/g,'').replace(/\+/g,'-').replace(/\//g,'_')
const un64=(s:string)=>atob(s.replace(/-/g,'+').replace(/_/g,'/'))
const raw=(s:string)=>Uint8Array.from(un64(s),c=>c.charCodeAt(0))
const encode=(b:ArrayBuffer)=>url64(String.fromCharCode(...new Uint8Array(b)))
export async function digest(s:string){return encode(await crypto.subtle.digest('SHA-256',bytes(s)))}
const secret=()=>crypto.subtle.importKey('raw',raw(conf.CHAIR_CONTACT_KEY),'AES-GCM',false,['encrypt','decrypt'])
export async function seal(s:string,id:string){
 const iv=crypto.getRandomValues(new Uint8Array(12))
 return encode(iv.buffer)+'.'+encode(await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:bytes(id)},await secret(),bytes(s)))
}
export async function openContact(s:string,id:string){
 const [iv,data]=s.split('.')
 return JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:raw(iv),additionalData:bytes(id)},await secret(),raw(data))))
}
export async function limit(key:string,ms:number){
 const db=getDb(),now=Date.now()
 await db.delete(limits).where(lt(limits.until,now))
 return (await db.insert(limits).values({id:await digest(conf.CHAIR_CONTACT_KEY+key),until:now+ms}).onConflictDoNothing().returning()).length>0
}
export const sms=()=>!!(conf.TWILIO_ACCOUNT_SID&&conf.TWILIO_AUTH_TOKEN&&conf.TWILIO_VERIFY_SERVICE_SID)
export const reminders=()=>sms()&&!!conf.TWILIO_MESSAGING_SERVICE_SID
export function staffNumbers(){
 const nums=(conf.CHAIR_STAFF_PHONES||'').split(',').map(s=>s.trim())
 return nums.length===3&&new Set(nums).size===3&&nums.every(n=>/^\+1\d{10}$/.test(n))?nums:[]
}
async function twilio(url:string,params:Record<string,string>){
 const r=await fetch(url,{method:'POST',headers:{Authorization:'Basic '+btoa(conf.TWILIO_ACCOUNT_SID+':'+conf.TWILIO_AUTH_TOKEN),'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(params),signal:AbortSignal.timeout(8000)})
 if(!r.ok)throw Error('Provider unavailable')
 return await r.json() as {status:string,sid:string}
}
export async function verify(phone:string,code?:string){
 if(!sms())return false
 const url='https://verify.twilio.com/v2/Services/'+conf.TWILIO_VERIFY_SERVICE_SID+'/'
 const r=code?await twilio(url+'VerificationCheck',{To:phone,Code:code}):await twilio(url+'Verifications',{To:phone,Channel:'sms'})
 return r.status===(code?'approved':'pending')
}
const messages=()=> 'https://api.twilio.com/2010-04-01/Accounts/'+conf.TWILIO_ACCOUNT_SID+'/Messages'
export async function schedule(slot:string,phone:string){
 const hour=Number(slot.slice(-2)),day=slot.slice(2,12)
 const noon=Date.parse(day+'T12:00Z')
 const localHour=Number(new Intl.DateTimeFormat('en-US',{hourCycle:'h23',hour:'2-digit',timeZone:'America/Los_Angeles'}).format(noon))
 const send=new Date(noon+(hour-localHour-2)*3600000)
 if(send.getTime()<Date.now()+16*60000)return null
 const r=await twilio(messages()+'.json',{To:phone,MessagingServiceSid:conf.TWILIO_MESSAGING_SERVICE_SID,ScheduleType:'fixed',SendAt:send.toISOString(),Body:'ChairTime demo reminder: '+day+' at '+(hour%12||12)+(hour>=12?' PM':' AM')+' Pacific. Pay at the shop. Reply STOP to opt out.'})
 return r.status==='scheduled'?r.sid:null
}
export async function unschedule(sid:string|null){
 if(sid)await twilio(messages()+'/'+sid+'.json',{Status:'canceled'}).catch(()=>null)
}
const vapid=()=>JSON.parse(conf.CHAIR_VAPID)
export function applicationKey(){const k=vapid();return url64(String.fromCharCode(4)+un64(k.x)+un64(k.y))}
export function allowed(endpoint:string){
 try{
 const u=new URL(endpoint)
 return u.protocol==='https:'&&!u.port&&!u.username&&!u.password&&!u.hash&&['fcm.googleapis.com','updates.push.services.mozilla.com','web.push.apple.com'].includes(u.hostname)
 }catch{return false}
}
export async function notify(index:number,origin:string,only?:string){
 const subs=await getDb().select().from(devices).where(inArray(devices.role,[3,index]))
 if(!subs.length)return
 const targets=subs.filter(s=>!only||s.endpoint===only&&s.role===index)
 if(!targets.length)return false
 const key=await crypto.subtle.importKey('jwk',vapid(),{name:'ECDSA',namedCurve:'P-256'},false,['sign'])
 const outcomes=await Promise.allSettled(targets.map(async({endpoint})=>{
  if(!allowed(endpoint))return
  const jwt=url64(JSON.stringify({typ:'JWT',alg:'ES256'}))+'.'+url64(JSON.stringify({aud:new URL(endpoint).origin,sub:origin+'/owner',exp:Math.floor(Date.now()/1000)+3600}))
  const sig=encode(await crypto.subtle.sign({name:'ECDSA',hash:'SHA-256'},key,bytes(jwt)))
  const r=await fetch(endpoint,{method:'POST',headers:{TTL:'900',Authorization:'vapid t='+jwt+'.'+sig+', k='+applicationKey()},redirect:'error',signal:AbortSignal.timeout(3500)})
  if(r.status===410||r.status===404)await getDb().delete(devices).where(eq(devices.endpoint,endpoint))
  return r.ok
 }))
 return outcomes.some(x=>x.status==="fulfilled"&&x.value===true)
}
