import React from 'react'
import { createRoot } from 'react-dom/client'
import Calendar from './Calendar'
import css from './theme.css'
export function mount(host:HTMLElement){
 const shadow=host.attachShadow({mode:'open'})
 const style=document.createElement('style')
 style.textContent=String(css)
 const container=document.createElement('div')
 shadow.append(style,container)
 const stop=window.ChairLanguage.watch(shadow)
 const root=createRoot(container)
 return {update:(props:React.ComponentProps<typeof Calendar>)=>root.render(<Calendar {...props}/>),destroy:()=>{stop();root.unmount()}}
}
export {bookings} from './Bookings'
