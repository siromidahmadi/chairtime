import {barber,reply} from '../../../lib/staff'
import {applicationKey,allowed,limit,notify} from '../../../lib/notifications'
import {getDb} from '../../../db'
import {devices} from '../../../db/schema'
import {eq,and} from 'drizzle-orm'
export async function GET(){return reply({key:applicationKey()})}
export async function POST(req:Request){
 const role=await barber(req)
 if(role<0)return reply(false,401)
 const {endpoint,remove,test}=(await req.json().catch(()=>null)||{}) as Record<string,unknown>
 if(typeof endpoint!=='string'||endpoint.length>2048||!allowed(endpoint))return reply(false,400)
 if(test===true){
  if(!await limit('push-test'+endpoint,15000))return reply(false,429)
  return (await notify(role,new URL(req.url).origin,endpoint))?reply(true):reply(false,502)
 }
 if(remove)await getDb().delete(devices).where(and(eq(devices.endpoint,endpoint),eq(devices.role,role)))
 else await getDb().insert(devices).values({endpoint,role}).onConflictDoUpdate({target:devices.endpoint,set:{role}})
 return reply(true)
}
