import {customer,read,write,prices} from '../../../lib/shop'
import {seal,openContact,limit} from '../../../lib/notifications'
import {reply} from '../../../lib/staff'
import {getDb} from '../../../db'
import {bookings as b} from '../../../db/schema'
import {eq,and} from 'drizzle-orm'
export async function GET(req:Request){
 const id=await customer(req)
 if(!id)return reply(false,401)
 const record=await read(id)
 if(!record)return reply(false,401)
 const tickets=await getDb().select({slot:b.slot,id:b.id,service:b.service,amount:b.amount}).from(b).where(eq(b.customer,id))
 return reply({profile:await openContact(record,id),tickets})
}
export async function POST(req:Request){
 if(!req.headers.get('content-type')?.startsWith('application/json'))return reply(false,400)
 const data=await req.json() as Record<string,unknown>
 if(data.create===true){
  if(!await limit('signup'+req.headers.get('cf-connecting-ip'),5000))return reply(false,429)
  const token=crypto.randomUUID().replaceAll('-','')
  const id=await customer(new Request(req.url,{headers:{'x-customer':token}}))
  await write(id,await seal(JSON.stringify({name:'',phone:'',note:'',favorites:[]}),id))
  return reply({token})
 }
 const id=await customer(req)
 if(!id||!await read(id))return reply(false,401)
 const {name,phone,note,favorites}=data
 if(typeof name!=='string'||name.length>50||typeof phone!=='string'||phone&&!/^\+1[2-9]\d{9}$/.test(phone)||typeof note!=='string'||note.length>180||!Array.isArray(favorites)||favorites.length>53||!favorites.every(x=>typeof x==='string'&&(/^[012]$/.test(x)||Object.hasOwn(prices,x))))return reply(false,400)
 await write(id,await seal(JSON.stringify({name,phone,note,favorites}),id))
 return reply(true)
}
