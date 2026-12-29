import {limit,sms,staffNumbers,verify,seal,reminders} from '../../../lib/notifications'
import {reply} from '../../../lib/staff'
export async function GET(){return reply({sms:sms(),reminders:reminders(),staff:staffNumbers().length===3})}
export async function POST(req:Request){
 if(!sms()||!req.headers.get('content-type')?.startsWith('application/json'))return reply(false,503)
 const {phone,index,code}=(await req.json().catch(()=>null)||{}) as Record<string,unknown>
 const staff=index!==undefined
 if(typeof phone!=='string'||!/^\+1[2-9]\d{9}$/.test(phone)||staff&&(typeof index!=='number'||staffNumbers()[index]!==phone))return reply(false,400)
 try{
  if(code!==undefined){
   if(!staff||typeof code!=='string'||!/^\d{4,10}$/.test(code)||!await limit('check'+phone,2500)||!await verify(phone,code))return reply(false,403)
   return reply({token:'session:'+await seal(JSON.stringify({phone,index,expires:Date.now()+8*3600000}),'staff')})
  }
  const ip=req.headers.get('cf-connecting-ip')||'unknown'
  if(!await limit('ip'+ip,15000)||!await limit('send'+phone,60000)||!await limit('global',3000))return reply(false,429)
  return await verify(phone)?reply(true):reply(false,400)
 }catch{return reply(false,503)}
}
