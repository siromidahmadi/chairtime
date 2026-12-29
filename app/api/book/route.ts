import {getDb} from '../../../db'
import {bookings} from '../../../db/schema'
import {eq} from 'drizzle-orm'
const json=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}})
export async function GET(){
 return json((await getDb().select({slot:bookings.slot}).from(bookings)).map(x=>x.slot))
}
export async function POST(req:Request){
 if(!req.headers.get('content-type')?.startsWith('application/json'))return json(false,400)
 const {slot,service}=await req.json().catch(()=>null)||{}
 if(typeof slot!='string'||!/^([012])-\d{4}-\d\d-\d\d-(1[0-7])$/.test(slot)||!['Cut','Cut + beard','Beard trim'].includes(service))return json(false,400)
 const day=slot.slice(2,12), date=new Date(day+'T12:00Z'), today=new Date().toLocaleDateString('sv-SE',{timeZone:'America/Los_Angeles'})
 if(!(date.getUTCDay()>0)||date.toISOString().slice(0,10)!=day||day<=today||+date-Date.parse(today)>15*86400000)return json(false,400)
 const id=crypto.randomUUID()
 const rows=await getDb().insert(bookings).values({slot,service,id}).onConflictDoNothing().returning()
 return rows.length?json({id}):json(false,409)
}
export async function DELETE(req:Request){
 const id=req.headers.get('x-ticket')
 if(!id)return json(false,400)
 return json((await getDb().delete(bookings).where(eq(bookings.id,id)).returning()).length===1)
}
