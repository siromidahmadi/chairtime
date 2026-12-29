import {profile,write,check} from '../../../lib/shop'
import {privateMode,barber,reply} from '../../../lib/staff'
import {getDb} from '../../../db'
import {bookings as b} from '../../../db/schema'
import {isNotNull} from 'drizzle-orm'
export async function GET(){
 const reviews=await getDb().select({slot:b.slot,rating:b.rating,review:b.review}).from(b).where(isNotNull(b.rating))
 return reply(await Promise.all([0,1,2].map(async i=>({...await profile(i),reviews:reviews.filter(r=>+r.slot[0]===i).map(({rating,review})=>({rating,review}))}))))
}
export async function POST(req:Request){
 const i=await barber(req)
 if(i<0||i>2||!privateMode(req))return reply(false,403)
 const p=await req.json() as Awaited<ReturnType<typeof profile>>
 try{if(!check(p)||JSON.stringify(p).length>740000)return reply(false,400)}catch{return reply(false,400)}
 await write('barber'+i,JSON.stringify(p))
 return reply(true)
}
