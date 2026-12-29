import {build} from 'esbuild'
import {readFile} from 'node:fs/promises'
import postcss from 'postcss'
import tailwind from '@tailwindcss/postcss'
await build({
 entryPoints:['booking/mount.tsx'],outfile:'public/calendar.js',globalName:'ChairCalendar',
 bundle:true,minify:true,jsx:'automatic',plugins:[{name:'calendar-css',setup(builder){
  builder.onLoad({filter:/theme\.css$/},async({path})=>{
   const result=await postcss([tailwind()]).process(await readFile(path,'utf8'),{from:path})
   return {contents:result.css,loader:'text'}
  })
 }}]
})
