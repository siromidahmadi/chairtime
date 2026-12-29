import {profile,available,move} from '../../../lib/shop'
import {getDb} from '../../../db'
import {bookings as b} from '../../../db/schema'
import {and,eq,like,isNull} from 'drizzle-orm'
import {privateMode,barber,reply} from '../../../lib/staff'
import {seal,limit,digest,openContact,unschedule} from '../../../lib/notifications'
export async function GET(req:Request){
 const index=await barber(req)
 if(index<0)return reply(false,401)
 const rows=await getDb().select().from(b).where(index===3?undefined:like(b.slot,index+'-%')).orderBy(b.slot)
 const visible=await Promise.all(rows.map(async({contact,reminder,customer,...r})=>{
  if(index!==3&&!privateMode(req))return {slot:r.slot,service:r.service,status:r.status,amount:r.amount,paid:r.paid,id:r.status==='blocked'?r.id:r.id.slice(0,8)}
  const clientId=customer?await digest(customer+r.slot[0]):null
  if(contact&&r.status==='confirmed'&&(index===3||privateMode(req))){
   try{
    const {name,phone,verified,manual,manualText}=await openContact(contact,r.id)
    return {...r,clientId,client:{name,phone,verified,manual,manualText}}
   }catch{}
  }
  return {...r,clientId}
 }))
 return reply({index,rows:visible})
}
export async function PATCH(req:Request){
 const index=await barber(req)
 if(index<0)return reply(false,401)
 const {slot,id,action,code,to,service,nickname}=(await req.json().catch(()=>null)||{}) as Record<string,unknown>
 if(typeof slot!=='string'||!/^([012])-\d{4}-\d\d-\d\d-1[0-7]$/.test(slot)||(index!==3&&Number(slot[0])!==index))return reply(false,400)
 const db=getDb()
 if(index!==3&&!privateMode(req)&&!['block','unblock'].includes(String(action)))return reply(false,403)
 if(action==='walk'&&index!==3){
  const p=await profile(index)
  if(typeof nickname!=='string'||nickname.length>32||typeof service!=='string'||!Object.hasOwn(p.prices,service)||!available(slot,p,true))return reply(false,400)
  const inserted=await db.insert(b).values({slot,id:crypto.randomUUID(),nickname,service,amount:p.prices[service]}).onConflictDoNothing().returning()
  return reply(!!inserted.length,inserted.length?200:409)
 }
 if(action==='block'){
  const day=slot.slice(2,12),date=new Date(day+'T12:00Z'),now=new Date().toLocaleDateString('sv-SE',{timeZone:'America/Los_Angeles'})
  if(!(date.getUTCDay()>0)||date.toISOString().slice(0,10)!==day||day<now||+date-Date.parse(now)>15*86400000)return reply(false,400)
  const inserted=await db.insert(b).values({slot,id:crypto.randomUUID(),status:'blocked',service:'Unavailable'}).onConflictDoNothing().returning()
  return reply(!!inserted.length,inserted.length?200:409)
 }
 if(typeof id!=='string'||typeof action!=='string')return reply(false,400)
 const match=(status:string)=>and(eq(b.slot,slot),eq(b.id,id),eq(b.status,status))
 if(action==='callback'&&index===3&&typeof code==='string'&&/^\d{6}$/.test(code)){
  if(!await limit('callback'+id,10000))return reply(false,429)
  const [row]=await db.select().from(b).where(match('confirmed'))
  if(!row?.contact)return reply(false,400)
  const client=await openContact(row.contact,id)
  if(!client.proof||client.proof!==await digest(id+code))return reply(false,403)
  const contact=await seal(JSON.stringify({...client,manual:true,proof:null}),id)
  const changed=await db.update(b).set({contact}).where(match('confirmed')).returning()
  return reply(!!changed.length,changed.length?200:409)
 }
 if(action==='move'&&typeof to==='string')return await move(id,slot,to)?reply(true):reply(false,409)
 const result=action==='absent'?await db.update(b).set({status:'no-show',contact:null,reference:null}).where(match('confirmed')).returning()
 :action==='cancel'?await db.delete(b).where(match('confirmed')).returning()
 :action==='unblock'?await db.delete(b).where(match('blocked')).returning()
 :action==='complete'?await db.update(b).set({status:'completed',contact:null,reference:null}).where(match('confirmed')).returning()
 :action==='paid'?await db.update(b).set({paid:new Date().toISOString()}).where(and(match('completed'),isNull(b.paid))).returning()
 :action==='undo'&&index===3?await db.update(b).set({paid:null}).where(match('completed')).returning()
 :[]
 if(action==='cancel'||action==='complete'||action==='absent')await unschedule(result[0]?.reminder)
 return reply(!!result.length,result.length?200:409)
}
