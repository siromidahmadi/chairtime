import {build} from 'esbuild'
import postcss from 'postcss'
import tailwind from '@tailwindcss/postcss'
import {readFile} from 'node:fs/promises'
await build({entryPoints:['booking/mount.tsx'],outfile:'public/calendar.js',bundle:true,minify:true,globalName:'ChairCalendar',jsx:'automatic',define:{'process.env.NODE_ENV':'"production"'},plugins:[{name:'theme',setup(b){
 b.onLoad({filter:/theme\.css$/},async({path})=>{
 const result=await postcss([tailwind()]).process(await readFile(path,'utf8'),{from:path})
 return {contents:result.css,loader:'text'}
 })
}}]})
