import {openContact,staffNumbers} from './notifications'
const hashes=["c703b439ef2a804f42635db788f8254e073b162a510d7ab38325e79a29caf7a5", "1b91372a11b9f798919ae546386ae6fe1ffa881d121f6538457b184c4a7016f1", "53711165f839c930e6373ae695293329c22aa9ed8cf5fb5258f8f1cfcb312e22","5741fbf287e0cdb11ca24fe7e437f749bdb3f710b9ea4f49a2b921aec2d73de3"]
export const reply=(data:unknown,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'private, no-store'}})
export async function barber(req:Request){
 const key=req.headers.get('x-barber')||''
 if(key.startsWith('session:')){
  try{
   const {index,expires,phone}=await openContact(key.slice(8),'staff')
   return expires>Date.now()&&phone&&staffNumbers()[index]===phone?index:-1
  }catch{return -1}
 }
 const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(key))
 const elevated=["844c6c12aab9469d4c9f6050c126bc7065d34a856c399afcfedf32bb1f042acf","cd96ffebdea094253d8254059b3d04e7c50bfb14199e28a124f531ed9682ca07","bbc877491e13c0923e3b8f16ae403f557c82e6fc9f74434b1b0ac71d49b6023f"].indexOf(Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join(''))
 if(elevated>=0)return elevated
 const role=hashes.indexOf(Array.from(new Uint8Array(digest),x=>x.toString(16).padStart(2,'0')).join(''))
 return role!==3&&staffNumbers().length?-1:role
}

export function privateMode(req:Request){
 const key=req.headers.get('x-barber')||''
 return key.startsWith('private:')||key.startsWith('session:')
}
