import {getDb} from '../../../db'
import {bookings as b} from '../../../db/schema'
import {and,eq,like} from 'drizzle-orm'
const hashes=["c703b439ef2a804f42635db788f8254e073b162a510d7ab38325e79a29caf7a5", "1b91372a11b9f798919ae546386ae6fe1ffa881d121f6538457b184c4a7016f1", "53711165f839c930e6373ae695293329c22aa9ed8cf5fb5258f8f1cfcb312e22"]
const reply=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store'}})
async function barber(req:Request){
 const key=req.headers.get('x-barber')||''
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key))
 return hashes.indexOf(Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join(''))
}
export async function GET(req:Request){
 const index=await barber(req)
 if(index<0)return reply(false,401)
 const rows=await getDb().select().from(b).where(like(b.slot,index+'-%')).orderBy(b.slot)
 return reply({index,rows})
}
export async function PATCH(req:Request){
 const index=await barber(req)
 if(index<0)return reply(false,401)
 const {slot,id,action}=(await req.json().catch(()=>null)||{}) as Record<string,unknown>
 if(typeof slot!=='string'||!slot.startsWith(index+'-')||typeof id!=='string'||typeof action!=="string"||!["complete","cancel"].includes(action))return reply(false,400)
 const match=and(eq(b.slot,slot),eq(b.id,id),eq(b.status,'confirmed'))
 const db=getDb()
 const result=action==='cancel'?await db.delete(b).where(match).returning():await db.update(b).set({status:'completed'}).where(match).returning()
 return reply(!!result.length,result.length?200:409)
}
