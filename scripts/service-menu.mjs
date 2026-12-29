import {readFileSync,writeFileSync} from 'node:fs'
const groups=JSON.parse(readFileSync('lib/services.json','utf8'))
writeFileSync('public/menu.js','// Generated from lib/services.json\nconst serviceGroups='+JSON.stringify(groups)+';\nconst servicePrices=Object.assign({},...Object.values(serviceGroups));\n')
