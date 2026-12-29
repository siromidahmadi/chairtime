import {eq,and} from 'drizzle-orm'
import {getDb} from '../db'
import {profiles,bookings as b} from '../db/schema'
import {digest,notify} from './notifications'
import groups from './services.json'
export const prices:Record<string,number>=Object.assign({},...Object.values(groups))
export const defaults=['Dr. Ray','Jordan Lee','Miles Brooks']
export const image=(s:string)=>typeof s==='string'&&s.length<95000&&(!s||/^data:image\/jpeg;base64,\/9j\/[a-zA-Z0-9+/=]+$/.test(s))
export const today=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'America/Los_Angeles'})
export function model(index:number){
 return {name:defaults[index],bio:['Classic cuts','Texture & styling','Fades & lineups'][index],avatar:index===0?'/dr-ray.jpeg':'',gallery:[] as {image:string,style:string}[],prices:{...prices},start:10,end:18,breakAt:-1,days:[1,2,3,4,5,6],away:'',back:''}
}
export type Profile=ReturnType<typeof model>
export async function read(id:string){
 return (await getDb().select().from(profiles).where(eq(profiles.id,id)))[0]?.data
}
export async function write(id:string,data:string){
 await getDb().insert(profiles).values({id,data}).onConflictDoUpdate({target:profiles.id,set:{data}})
}
export async function profile(i:number):Promise<Profile>{
 const raw=await read('barber'+i)
 return raw?JSON.parse(raw):model(i)
}
export function check(p:Profile){
 return typeof p.name==='string'&&/^[\p{L}\p{M} .’'-]{2,40}$/u.test(p.name)&&typeof p.bio==='string'&&p.bio.length<=60&&(p.avatar==='/dr-ray.jpeg'||image(p.avatar))&&Array.isArray(p.gallery)&&p.gallery.length<=6&&p.gallery.every(g=>typeof g.style==="string"&&g.image&&image(g.image)&&Object.hasOwn(prices,g.style))&&
 Object.keys(p.prices).length===Object.keys(prices).length&&Object.keys(prices).every(k=>Number.isInteger(p.prices[k])&&p.prices[k]>0&&p.prices[k]<=999)&&
 [p.start,p.end,p.breakAt].every(Number.isInteger)&&p.start>=10&&p.end<=18&&p.start<p.end&&(p.breakAt===-1||p.breakAt>=p.start&&p.breakAt<p.end)&&Array.isArray(p.days)&&p.days.every(d=>Number.isInteger(d)&&d>0&&d<7)&&
 ((!p.away&&!p.back)||[p.away,p.back].every(d=>/^\d{4}-\d\d-\d\d$/.test(d))&&p.back>=p.away)
}
export function available(slot:string,p:Profile,walk=false){
 if(!/^[0-2]-\d{4}-\d\d-\d\d-1[0-7]$/.test(slot))return false
 const day=slot.slice(2,12),date=new Date(day+'T12:00Z'),h=+slot.slice(-2),now=today()
 return p.days.includes(date.getUTCDay())&&date.toISOString().slice(0,10)===day&&(walk?day===now:day>now)&&+date-Date.parse(now)<15*86400000&&h>=p.start&&h<p.end&&h!==p.breakAt&&!(p.away&&day>=p.away&&day<=p.back)
}
export async function customer(req:Request){
 const token=req.headers.get('x-customer')||''
 return /^[a-f0-9]{32}$/.test(token)?'client'+await digest(token):''
}
export async function move(id:string,from:string,to:string){
 if(!id||from[0]!==to[0]||!await available(to,await profile(+from[0])))return false
 const updated=await getDb().update(b).set({slot:to}).where(and(eq(b.id,id),eq(b.slot,from),eq(b.status,'confirmed'))).returning().catch(()=>[])
 if(updated.length)await notify(+from[0]).catch(()=>null)
 return !!updated.length
}
