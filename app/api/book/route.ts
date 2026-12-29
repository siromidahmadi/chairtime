import {profile,available,customer,move,image,read} from '../../../lib/shop'
import {digest,seal,verify,sms,reminders,schedule,unschedule,notify,limit} from '../../../lib/notifications'
import groups from '../../../lib/services.json'
const prices:Record<string,number>=Object.assign({},...Object.values(groups))
const validServices=new Set(Object.values(groups).flatMap(group=>Object.keys(group)))
import {getDb} from '../../../db'
import {bookings} from '../../../db/schema'
import {and,eq} from 'drizzle-orm'
const json=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}})
export async function GET(req:Request){
 const ticket=req.headers.get('x-ticket')
 if(ticket&&req.headers.has('x-details')){
  const [row]=await getDb().select({slot:bookings.slot,amount:bookings.amount,status:bookings.status,rating:bookings.rating}).from(bookings).where(eq(bookings.id,ticket))
  return json(row||{status:'cancelled'})
 }
 if(ticket)return json((await getDb().select({status:bookings.status}).from(bookings).where(eq(bookings.id,ticket)))[0]?.status||'cancelled')
 return json((await getDb().select({slot:bookings.slot}).from(bookings)).map(x=>x.slot))
}
export async function POST(req:Request){
 if(!req.headers.get('content-type')?.startsWith('application/json'))return json(false,400)
 const {slot,service,nickname='',note='',reference='',quoted,name='',phone='',code='',optIn=false,manualText=false}=(await req.json().catch(()=>null)||{}) as Record<string,unknown>
 if(typeof nickname!=='string'||nickname.length>32||/[\x00-\x1f]/.test(nickname))return json(false,400)
 if(typeof slot!='string'||!/^([012])-\d{4}-\d\d-\d\d-(1[0-7])$/.test(slot)||typeof service!=="string"||!validServices.has(service))return json(false,400)
 const day=slot.slice(2,12), date=new Date(day+'T12:00Z'), today=new Date().toLocaleDateString('sv-SE',{timeZone:'America/Los_Angeles'})
 if(!(date.getUTCDay()>0)||date.toISOString().slice(0,10)!=day||day<=today||+date-Date.parse(today)>15*86400000)return json(false,400)
 const staff=await profile(+slot[0])
 if(!available(slot,staff)||quoted!==undefined&&quoted!==staff.prices[service])return json(false,409)
 if(typeof note!=='string'||note.length>180||typeof reference!=='string'||!image(reference))return json(false,400)
 const client=await customer(req)
 if(client&&!await read(client))return json(false,401)
 const id=crypto.randomUUID()
 if(typeof name!=='string'||name.length>50||typeof phone!=='string'||typeof code!=='string'||typeof optIn!=='boolean')return json(false,400)
 if(phone&&!/^\+1[2-9]\d{9}$/.test(phone))return json(false,400)
 if(typeof manualText!=="boolean"||manualText&&(!phone||optIn))return json(false,400)
 if(optIn&&(!phone||!reminders()))return json(false,400)
 if(phone&&sms()){
  if(!/^\d{4,10}$/.test(code)||!await limit('check'+phone,2500)||!await verify(phone,code).catch(()=>false))return json(false,422)
 }
 const callback=phone&&!sms()?String(crypto.getRandomValues(new Uint32Array(1))[0]%900000+100000):undefined
 const proof=callback?await digest(id+callback):null
 const contact=name||phone?await seal(JSON.stringify({proof,manualText,name:name.trim(),phone,verified:!!phone&&sms()}),id):null
 const rows=await getDb().insert(bookings).values({slot,service,id,contact,nickname:nickname.trim(),customer:client||null,note,reference,amount:staff.prices[service]}).onConflictDoNothing().returning()
 if(!rows.length)return json(false,409)
 const [sid]=await Promise.all([optIn?schedule(slot,phone).catch(()=>null):null,notify(Number(slot[0]),new URL(req.url).origin).catch(()=>null)])
 let scheduled=false
 if(sid){
  scheduled=(await getDb().update(bookings).set({reminder:sid}).where(and(eq(bookings.id,id),eq(bookings.status,'confirmed'))).returning().catch(()=>[])).length>0
  if(!scheduled)await unschedule(sid)
 }
 return json({id,scheduled,callback,amount:staff.prices[service]})
}
export async function DELETE(req:Request){
 const id=req.headers.get('x-ticket')
 if(!id)return json(false,400)
 const deleted=await getDb().delete(bookings).where(and(eq(bookings.id,id),eq(bookings.status,'confirmed'))).returning()
 await unschedule(deleted[0]?.reminder)
 return json(deleted.length===1)
}

export async function PATCH(req:Request){
 const id=req.headers.get('x-ticket')
 if(!id)return json(false,401)
 const {slot,to,rating,review}=(await req.json()||{}) as Record<string,unknown>
 if(typeof slot==='string'&&typeof to==='string'&&/^[012]-/.test(slot)){
  return await move(id,slot,to)?json(true):json(false,409)
 }
 if(typeof rating!=='number'||![1,2,3,4,5].includes(rating)||typeof review!=='string'||review.length>300)return json(false,400)
 const updated=await getDb().update(bookings).set({rating,review}).where(and(eq(bookings.id,id),eq(bookings.status,'completed'))).returning()
 return json(!!updated.length,updated.length?200:403)
}
